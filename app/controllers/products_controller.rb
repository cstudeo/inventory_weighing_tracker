class ProductsController < ApplicationController
  def index
    products = Product.all
    sum_of_weights = products.group(:category).sum(:weight_in_kg)
    weighing_process_and_import_date = ImportHistory.all

    render json: { products: products, sums: sum_of_weights, startingDates: weighing_process_and_import_date}
  end
end