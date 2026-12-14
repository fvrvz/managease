# frozen_string_literal: true

class CreateHiringTables < ActiveRecord::Migration[8.1]
  def change
    create_table :job_postings do |t|
      t.string :slug, null: false
      t.string :title, null: false
      t.string :department, null: false
      t.string :location, null: false, default: 'Remote'
      t.string :employment_type, null: false, default: 'Full-time'
      t.text :summary, null: false
      t.jsonb :responsibilities, null: false, default: []
      t.jsonb :requirements, null: false, default: []
      t.string :compensation_range
      t.string :status, null: false, default: 'draft'
      t.datetime :published_at
      t.references :created_by, foreign_key: { to_table: :users }, null: true

      t.timestamps
    end

    add_index :job_postings, :slug, unique: true
    add_index :job_postings, :status

    create_table :job_applications do |t|
      t.references :job_posting, null: false, foreign_key: true
      t.string :candidate_name, null: false
      t.string :candidate_email, null: false
      t.string :portfolio_url
      t.string :linkedin_url
      t.text :cover_note
      t.string :storage_provider, null: false, default: 'local'
      t.string :stage, null: false, default: 'applied'
      t.text :internal_notes

      t.timestamps
    end

    add_index :job_applications, :stage
    add_index :job_applications, [:job_posting_id, :candidate_email], unique: true
  end
end
