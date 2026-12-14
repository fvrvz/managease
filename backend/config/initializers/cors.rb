Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins ENV.fetch('FRONTEND_URL', 'http://localhost:5173').split(',').map(&:strip)

    resource '*',
      headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head],
      expose: ['Authorization'],
      max_age: 600
  end

  allow do
    origins ENV.fetch(
      'PUBLIC_CAREERS_ORIGINS',
      'https://fayso.org,https://www.fayso.org,http://localhost:5173,http://localhost:4321'
    ).split(',').map(&:strip)

    resource '/api/v1/public/*',
      headers: :any,
      methods: [:get, :post, :options, :head],
      max_age: 600
  end
end
