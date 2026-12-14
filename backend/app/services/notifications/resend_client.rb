# frozen_string_literal: true

require 'net/http'
require 'json'

module Notifications
  class ResendClient
    RESEND_ENDPOINT = URI('https://api.resend.com/emails')

    def self.send_application_emails(application)
      api_key = ENV['RESEND_API_KEY'].to_s.strip
      if api_key.blank?
        Rails.logger.info("[ResendClient] Skipping email for application=#{application.id} (RESEND_API_KEY not configured)")
        return false
      end

      from = ENV.fetch('RESEND_FROM_EMAIL', 'FaySo Careers <careers@fayso.org>')
      notify_to = ENV.fetch('CAREERS_NOTIFY_EMAIL', 'contact@fayso.org')
      job = application.job_posting

      deliver(
        api_key: api_key,
        from: from,
        to: [application.candidate_email],
        subject: "Application received: #{job.title} at FaySo",
        text: <<~TEXT
          Hi #{application.candidate_name},

          Thank you for applying for the #{job.title} (#{job.department}) role at FaySo.
          Our team at FaySo Labs has received your application and will review it shortly.

          Best regards,
          FaySo Hiring Team
          https://fayso.org/careers
        TEXT
      )

      deliver(
        api_key: api_key,
        from: from,
        to: [notify_to],
        reply_to: application.candidate_email,
        subject: "[FaySo Careers] New application: #{application.candidate_name} -> #{job.title}",
        text: <<~TEXT
          Candidate: #{application.candidate_name} <#{application.candidate_email}>
          Role: #{job.title} (#{job.department} · #{job.location})
          Portfolio: #{application.portfolio_url.presence || 'N/A'}
          LinkedIn: #{application.linkedin_url.presence || 'N/A'}
          Storage Provider: #{application.storage_provider}
          Resume Attached: #{application.resume.attached? ? application.resume.filename : 'No'}

          Cover Note:
          #{application.cover_note.presence || 'None provided'}
        TEXT
      )
    end

    def self.deliver(api_key:, from:, to:, subject:, text:, reply_to: nil)
      payload = { from: from, to: to, subject: subject, text: text }
      payload[:reply_to] = reply_to if reply_to.present?

      http = Net::HTTP.new(RESEND_ENDPOINT.host, RESEND_ENDPOINT.port)
      http.use_ssl = true
      http.open_timeout = 5
      http.read_timeout = 8

      req = Net::HTTP::Post.new(RESEND_ENDPOINT)
      req['Authorization'] = "Bearer #{api_key}"
      req['Content-Type'] = 'application/json'
      req.body = payload.to_json

      res = http.request(req)
      res.is_a?(Net::HTTPSuccess)
    rescue StandardError => e
      Rails.logger.warn("[ResendClient] Delivery error: #{e.message}")
      false
    end
  end
end
