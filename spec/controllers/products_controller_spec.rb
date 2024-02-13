require 'rails_helper'

RSpec.describe ProductsController, type: :controller do
  let(:product) { FactoryBot.create(:product) }

  describe '#products' do
    it 'should return 200 on index' do
      get :index
      expect(response).to have_http_status(:success)
      parsed_response = JSON.parse(response.body)
      expect(parsed_response['products']).to eq(Product.all.map(&:as_json))
    end
  end
end
