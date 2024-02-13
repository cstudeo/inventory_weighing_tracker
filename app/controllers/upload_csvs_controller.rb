class UploadCsvsController < ApplicationController
  include CsvParser

  def index
  end
  
  def create
    data = read_files(upload_params)
      
    Product.insert_all(data)
    ImportHistory.create(started_date: @lowest_date)
    render json: { status: 'success' }
    rescue
    render json: { status: :unprocessable_entity }
  end
  
  private
  
  def upload_params
    params.permit(csvFiles: [])[:csvFiles]
  end
end
