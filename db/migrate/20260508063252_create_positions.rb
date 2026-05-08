class CreatePositions < ActiveRecord::Migration[8.1]
  def change
    create_table :positions do |t|
      t.decimal :latitude
      t.decimal :longitude

      t.timestamps
    end
  end
end
