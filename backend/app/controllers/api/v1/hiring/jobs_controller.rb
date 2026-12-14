# frozen_string_literal: true

module Api
  module V1
    module Hiring
      class JobsController < Api::V1::BaseController
        before_action :set_job, only: [:show, :update, :destroy]

        def index
          jobs = JobPosting.order(created_at: :desc)
          render json: {
            data: jobs.map { |j| serialize_job(j) }
          }
        end

        def show
          render json: { data: serialize_job(@job) }
        end

        def create
          job = JobPosting.new(job_params)
          job.created_by = current_user
          if job.save
            render json: { data: serialize_job(job) }, status: :created
          else
            render json: { error: 'Validation failed', details: job.errors.full_messages }, status: :unprocessable_entity
          end
        end

        def update
          if @job.update(job_params)
            render json: { data: serialize_job(@job) }
          else
            render json: { error: 'Validation failed', details: @job.errors.full_messages }, status: :unprocessable_entity
          end
        end

        def destroy
          @job.destroy!
          head :no_content
        end

        private

        def set_job
          @job = JobPosting.find(params[:id])
        end

        def job_params
          params.permit(
            :slug,
            :title,
            :department,
            :location,
            :employment_type,
            :summary,
            :compensation_range,
            :status,
            responsibilities: [],
            requirements: []
          )
        end

        def serialize_job(job)
          {
            id: job.id,
            slug: job.slug,
            title: job.title,
            department: job.department,
            location: job.location,
            employment_type: job.employment_type,
            summary: job.summary,
            responsibilities: job.responsibilities,
            requirements: job.requirements,
            compensation_range: job.compensation_range,
            status: job.status,
            published_at: job.published_at,
            applications_count: job.job_applications.count,
            created_at: job.created_at,
            updated_at: job.updated_at
          }
        end
      end
    end
  end
end
