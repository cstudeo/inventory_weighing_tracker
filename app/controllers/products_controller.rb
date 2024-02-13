class ProductsController < ApplicationController
  def index
    products = Product.all
    sum_of_weights = products.group(:category)
                             .sum(:weight_in_kg)

    render json: { products: products, sums: sum_of_weights, startingDates: ImportHistory.all }
  end
end