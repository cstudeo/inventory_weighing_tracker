module CsvParser
  extend ActiveSupport::Concern
  
  def read_files(csv_files)
    @lowest_date = Date.new(3000, 1, 1)
    data = []
    csv_files.each { |file| data.push(*parse_csv(file)) }

    data
  end

  def parse_csv(file)
    csv_data = []
    CSV.foreach(file, headers: true) do |row|
      date = Date.parse(row['date'])
      @lowest_date = date if date < @lowest_date

      product_id = row['product_id']
      category = product_id[0..2]
      original_weight = row['weight'].to_f
      unit = row['unit'].chop
      weight_in_kgs = Unitwise(original_weight, unit.downcase).convert_to('kilogram').to_f.round(3)
      
      csv_data << { 
        date: date,
        product_id: product_id,
        weight: original_weight,
        category: category,
        unit: unit,
        weight_in_kg: weight_in_kgs
      }
    end

    csv_data
  end
end
