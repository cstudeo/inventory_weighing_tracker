Rails.application.routes.draw do
  root 'upload_csvs#index'

  resources :products, only: [:index]
  resources :upload_csvs, only: [:create]
end
