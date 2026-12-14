# frozen_string_literal: true

class JobPosting < ApplicationRecord
  STATUSES = %w[draft published closed].freeze

  belongs_to :created_by, class_name: 'User', optional: true
  has_many :job_applications, dependent: :destroy

  validates :title, presence: true, length: { maximum: 140 }
  validates :slug, presence: true, uniqueness: true, format: { with: /\A[a-z0-9-]+\z/ }
  validates :department, presence: true, length: { maximum: 80 }
  validates :location, presence: true, length: { maximum: 80 }
  validates :employment_type, presence: true, length: { maximum: 60 }
  validates :summary, presence: true, length: { maximum: 2000 }
  validates :status, inclusion: { in: STATUSES }

  before_validation :assign_slug, on: :create
  before_save :sync_published_at

  scope :published, -> { where(status: 'published').order(published_at: :desc, created_at: :desc) }

  private

  def assign_slug
    return if slug.present? || title.blank?

    base = title.downcase.gsub(/[^a-z0-9]+/, '-').gsub(/\A-|-\z/, '')
    candidate = base
    suffix = 2
    while self.class.exists?(slug: candidate)
      candidate = "#{base}-#{suffix}"
      suffix += 1
    end
    self.slug = candidate
  end

  def sync_published_at
    if status == 'published' && published_at.blank?
      self.published_at = Time.current
    elsif status != 'published' && will_save_change_to_status? && status == 'draft'
      self.published_at = nil
    end
  end
end
