class WatchPositionsController < ApplicationController
  before_action :set_watch_position, only: %i[ show edit update destroy ]

  # GET /watch_positions or /watch_positions.json
  def index
    @watch_positions = WatchPosition.all
  end

  # GET /watch_positions/1 or /watch_positions/1.json
  def show
  end

  # GET /watch_positions/new
  def new
    @watch_position = WatchPosition.new
  end

  # GET /watch_positions/1/edit
  def edit
  end

  # POST /watch_positions or /watch_positions.json
  def create
    @watch_position = WatchPosition.new(watch_position_params)

      # respond_to do |format|
      if @watch_position.save
        @watch_positions = WatchPosition.all
        # format.html { redirect_to @watch_position, notice: "Watch position was successfully created." }
        # format.json { render :show, status: :created, location: @watch_position }
      else
        render :new, status: :unprocessable_entity
      end
    # end
  end

  # PATCH/PUT /watch_positions/1 or /watch_positions/1.json
  def update
    respond_to do |format|
      if @watch_position.update(watch_position_params)
        format.html { redirect_to @watch_position, notice: "Watch position was successfully updated.", status: :see_other }
        format.json { render :show, status: :ok, location: @watch_position }
      else
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: @watch_position.errors, status: :unprocessable_entity }
      end
    end
  end

  # DELETE /watch_positions/1 or /watch_positions/1.json
  def destroy
    @watch_position.destroy!

    respond_to do |format|
      format.html { redirect_to watch_positions_path, notice: "Watch position was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_watch_position
      @watch_position = WatchPosition.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def watch_position_params
      params.expect(watch_position: [ :latitude, :longitude ])
    end
end
