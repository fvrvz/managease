# frozen_string_literal: true

class JobApplication < ApplicationRecord
  STAGES = %w[applied screening interview offer rejected].freeze
  ALLOWED_RESUME_TYPES = %w[
    application/pdf
    application/msword
    application/vnd.openxmlformats-officedocument.wordprocessingml.document
  ].freeze
  MAX_RESUME_BYTES = 10.megabytes

  belongs_to :job_posting
  has_one_attached :resume

  validates :candidate_name, presence: true, length: { maximum: 120 }
  validates :candidate_email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :candidate_email, uniqueness: {
    scope: :job_posting_id,
    case_sensitive: false,
    message: 'has already applied for this role'
  }
  validates :stage, inclusion: { in: STAGES }
  validates :resume,
    content_type: ALLOWED_RESUME_TYPES,
    size: { less_than_or_equal_to: MAX_RESUME_BYTES },
    if: -> { resume.attached? }
end
