require 'rails_helper'

RSpec.describe UploadCsvsController, type: :controller do

  describe 'POST #upload_csv' do
    let(:csv_data) do
      "date,product_id,weight,unit\n" \
      "2022-03-01 01:30:32.977497+00:00,GRP-1B406020000607D000003422,0.180,kilograms\n" \
      "2021-03-02 01:31:33.819767+00:00,DAY-16A406020000707D000004447,0.300,kilograms\n" \
      "2022-03-02 01:31:13.627227+00:00,GRP-18C406020000608E000003339,0.541,kilograms\n" \
      "2022-04-01 01:31:25.036228+00:00,ONE-11A406020000607D000003339,700,grams\n" \
      "2021-04-01 01:31:57.697897+00:00,DAY-11B406020000007D000005655,0.97,kilograms\n" \
      "2022-04-21 01:32:29.234987+00:00,ONE-11A4AF0200000022000006728,860,grams\n"
    end

    let(:formatted_data) do
      [
        { date: '2022-03-01 01:30:32.977497+00:00', product_id: 'GRP-1B406020000607D000003422', weight: 0.180, unit: 'kilograms', weight_in_kg: 0.180 },
        { date: '2021-03-02 01:31:33.819767+00:00', product_id: 'DAY-16A406020000707D000004447', weight: 0.300, unit: 'kilograms', weight_in_kg: 0.300 }
      ]
    end

    before do
      # mocking
      allow(controller).to receive(:upload_params).and_return(csvFiles: [csv_data])
      allow(controller).to receive(:read_files).and_return(formatted_data)
    end

    it 'uploads CSV files and creates products' do
      expect(Product).to receive(:insert_all).with(formatted_data)
      expect(ImportHistory).to receive(:create)

      post :create
      expect(response).to have_http_status(:success)
      expect(JSON.parse(response.body)).to eq({ 'status' => 'success' })
    end
  end
end
