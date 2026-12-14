# frozen_string_literal: true

module Api
  module V1
    module Public
      class JobsController < ApplicationController
        rescue_from ActiveRecord::RecordNotFound do
          render json: { error: 'Job posting not found' }, status: :not_found
        end

        def index
          jobs = JobPosting.published
          render json: { data: jobs.map { |j| serialize_job(j) } }
        end

        def show
          job = JobPosting.published.find_by!(slug: params[:slug])
          render json: { data: serialize_job(job, detailed: true) }
        end

        def apply
          job = JobPosting.published.find_by!(slug: params[:slug])

          application = job.job_applications.new(
            candidate_name: params[:candidate_name],
            candidate_email: params[:candidate_email],
            portfolio_url: params[:portfolio_url],
            linkedin_url: params[:linkedin_url],
            cover_note: params[:cover_note],
            storage_provider: Storage::Provider.active_provider
          )

          if params[:resume].present?
            Storage::Provider.attach_file(application.resume, params[:resume])
          end

          if application.save
            Notifications::ResendClient.send_application_emails(application)
            render json: {
              data: {
                id: application.id,
                job_slug: job.slug,
                stage: application.stage,
                created_at: application.created_at
              }
            }, status: :created
          else
            render json: {
              error: 'Validation failed',
              details: application.errors.full_messages
            }, status: :unprocessable_entity
          end
        end

        private

        def serialize_job(job, detailed: false)
          payload = {
            id: job.id,
            slug: job.slug,
            title: job.title,
            department: job.department,
            location: job.location,
            employment_type: job.employment_type,
            summary: job.summary,
            compensation_range: job.compensation_range,
            published_at: job.published_at
          }
          if detailed
            payload[:responsibilities] = job.responsibilities
            payload[:requirements] = job.requirements
          end
          payload
        end
      end
    end
  end
end
