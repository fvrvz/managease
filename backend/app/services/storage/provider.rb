# frozen_string_literal: true

module Storage
  # Configurable object storage adapter supporting Tigris (S3-compatible),
  # Cloudflare R2, AWS S3, and local disk via Rails ActiveStorage.
  class Provider
    SUPPORTED_PROVIDERS = %w[local tigris r2 s3].freeze

    def self.active_provider
      raw = ENV.fetch('STORAGE_PROVIDER', ENV.fetch('STORAGE_SERVICE', 'local')).to_s.downcase.strip
      SUPPORTED_PROVIDERS.include?(raw) ? raw : 'local'
    end

    def self.attach_file(attachment_proxy, file)
      return false if file.blank?

      attachment_proxy.attach(
        io: file.respond_to?(:tempfile) ? file.tempfile : file,
        filename: file.respond_to?(:original_filename) ? file.original_filename : 'resume.pdf',
        content_type: file.respond_to?(:content_type) ? file.content_type : 'application/pdf'
      )
      true
    end

    def self.download_url(attachment_proxy, expires_in: 15.minutes)
      return nil unless attachment_proxy.attached?

      Rails.application.routes.url_helpers.rails_blob_url(
        attachment_proxy,
        disposition: 'attachment',
        only_path: true
      )
    rescue StandardError
      nil
    end
  end
end
