class CreateProducts < ActiveRecord::Migration[7.1]
  def change
    create_table :products do |t|
      t.string :category
      t.datetime :date
      t.string :product_id
      t.string :unit
      t.decimal :weight
      t.decimal :weight_in_kg

      t.timestamps
    end
  end
end
