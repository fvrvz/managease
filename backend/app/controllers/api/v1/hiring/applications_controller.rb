# frozen_string_literal: true

module Api
  module V1
    module Hiring
      class ApplicationsController < Api::V1::BaseController
        before_action :set_application, only: [:update, :resume]

        def index
          scope = JobApplication.includes(:job_posting).order(created_at: :desc)
          scope = scope.where(job_posting_id: params[:job_posting_id]) if params[:job_posting_id].present?
          scope = scope.where(stage: params[:stage]) if params[:stage].present?

          render json: {
            data: scope.map { |app| serialize_application(app) }
          }
        end

        def update
          if @application.update(application_params)
            render json: { data: serialize_application(@application) }
          else
            render json: { error: 'Validation failed', details: @application.errors.full_messages }, status: :unprocessable_entity
          end
        end

        def resume
          unless @application.resume.attached?
            return render json: { error: 'No resume attached' }, status: :not_found
          end

          url = Storage::Provider.download_url(@application.resume)
          render json: {
            data: {
              url: url,
              filename: @application.resume.filename.to_s,
              content_type: @application.resume.content_type,
              storage_provider: @application.storage_provider
            }
          }
        end

        private

        def set_application
          @application = JobApplication.find(params[:id])
        end

        def application_params
          params.permit(:stage, :internal_notes)
        end

        def serialize_application(app)
          {
            id: app.id,
            job_posting_id: app.job_posting_id,
            job_title: app.job_posting&.title,
            candidate_name: app.candidate_name,
            candidate_email: app.candidate_email,
            portfolio_url: app.portfolio_url,
            linkedin_url: app.linkedin_url,
            cover_note: app.cover_note,
            stage: app.stage,
            internal_notes: app.internal_notes,
            storage_provider: app.storage_provider,
            has_resume: app.resume.attached?,
            resume_filename: app.resume.attached? ? app.resume.filename.to_s : nil,
            created_at: app.created_at
          }
        end
      end
    end
  end
end
