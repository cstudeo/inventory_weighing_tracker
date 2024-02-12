class UploadCsvsController < ApplicationController
  include CsvParser

  def index
  end
  
  def create
    csv_files = upload_params
    data = read_files(csv_files)
    Product.insert_all(data)
  
    ImportHistory.create(started_date: @lowest_date)
    render json: { status: 'success' }
  end
  
  private
  
  def upload_params
    params.permit(csvFiles: [])[:csvFiles]
  end
end