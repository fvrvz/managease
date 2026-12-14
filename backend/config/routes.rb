Rails.application.routes.draw do
  # Health check
  get '/health', to: proc { [200, {}, [{ status: 'ok' }.to_json]] }

  oidc_cfg = Rails.application.config.try(:auth)&.dig(:oidc) || {}
  oidc_enabled = oidc_cfg[:enabled] == true || ENV['OIDC_ENABLED'] == 'true'

  auth_controllers = {
    sessions: 'auth/sessions',
    registrations: 'auth/registrations',
    confirmations: 'auth/confirmations'
  }
  auth_controllers[:omniauth_callbacks] = 'auth/omniauth_callbacks' if oidc_enabled

  devise_for :users,
    path: 'auth',
    path_names: {
      sign_in: 'login',
      sign_out: 'logout',
      registration: 'register'
    },
    controllers: auth_controllers

  # OIDC Callback
  get '/auth/oidc/callback', to: 'auth/omniauth_callbacks#openid_connect'
  post '/auth/oidc/callback', to: 'auth/omniauth_callbacks#openid_connect'

  # API V1 namespace
  namespace :api do
    namespace :v1 do
      # Current user
      get '/me', to: 'users#me'
      put '/me', to: 'users#update_me'

      # GitHub Webhook (called by GitHub servers or UI test)
      post '/github/webhook', to: 'github_webhooks#receive'

      # Projects
      resources :projects do
        member do
          get :members
          post :add_member
          put 'members/:user_id', to: 'projects#update_member', as: :update_member
          delete 'members/:user_id', to: 'projects#remove_member', as: :remove_member
          get :workflow
          put :workflow, to: 'projects#update_workflow'
          put :github_settings
        end

        resources :sprints do
          member do
            post :start
            post :complete
          end
        end

        resources :epics
        resources :labels
        resources :issues, only: [:index, :create] do
          collection do
            post :import
          end
        end
        resources :reports, only: [] do
          collection do
            get :burndown
            get :velocity
            get :issue_summary
            get :time_tracking
          end
        end
        resources :imports, only: [:create] do
          collection do
            post  :ai_analyze
            post  :ai_commit
            get   :ai_settings
            put   :ai_settings, to: 'imports#update_ai_settings'
            patch :ai_settings, to: 'imports#update_ai_settings'
            get   :ai_models
            post  :ai_models
          end
        end
      end

      # Users management for managers & leads
      resources :users, only: [:index, :create, :update, :destroy]

      # Issues (full CRUD at top level for cross-project convenience)
      resources :issues do
        member do
          patch :move
          patch :reorder
          patch :assign
          get :work_logs
          post :work_logs, to: 'issues#log_work'
        end
        resources :comments
        resources :attachments, only: [:index, :create, :destroy]
        resources :links, controller: 'issue_links', only: [:index, :create, :destroy]
      end

      # Comments (also accessible standalone)
      resources :comments, only: [:show, :update, :destroy]

      # Public Careers API (consumed by fayso.org/careers)
      namespace :public do
        resources :jobs, only: [:index, :show], param: :slug do
          member do
            post :apply
          end
        end
      end

      # Authenticated HR / Hiring Admin API
      namespace :hiring do
        resources :jobs, only: [:index, :show, :create, :update, :destroy]
        resources :applications, only: [:index, :update] do
          member do
            get :resume
          end
        end
      end
    end
  end

  # Rswag UI and API
  mount Rswag::Ui::Engine => '/api-docs'
  mount Rswag::Api::Engine => '/api-docs'
end
