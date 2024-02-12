class CreateImportHistories < ActiveRecord::Migration[7.1]
  def change
    create_table :import_histories do |t|
      t.datetime :started_date

      t.timestamps
    end
  end
end
