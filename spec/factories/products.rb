
FactoryBot.define do
  factory :product do
    category { "Example Category" }
    date { Date.today }
    product_id { "ABC123" }
    unit { "kg" }
    weight { 10.5 }
    weight_in_kg { 10.5 }
  end
end