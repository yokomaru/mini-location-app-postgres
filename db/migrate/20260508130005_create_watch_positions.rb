class CreateWatchPositions < ActiveRecord::Migration[8.1]
  def change
    create_table :watch_positions do |t|
      t.decimal :latitude, precision: 10, scale: 6
      t.decimal :longitude, precision: 10, scale: 6

      t.timestamps
    end
  end
end
