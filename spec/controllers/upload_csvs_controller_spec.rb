require 'rails_helper'

RSpec.describe UploadCsvsController, type: :controller do

  describe 'POST #upload_csv' do
  let(:csv_file) { fixture_file_upload('spec/fixtures/sample.csv', 'text/csv') }

    it 'uploads valid CSV files and creates products' do
      post :create, params: { csvFiles: [csv_file] }

      expect(response).to have_http_status(:success)
      expect(JSON.parse(response.body, symbolize_names: true)).to eq({ status: "ok" })
    end

    it 'uploads invalid CSV files and handles errors' do
      post :create, params: { csvFiles: ['invalid csv'] }
    
      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body, symbolize_names: true)).to eq({ status: "unprocessable_entity" })
    end
  end
end
