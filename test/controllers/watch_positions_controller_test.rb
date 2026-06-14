require "test_helper"

class WatchPositionsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @watch_position = watch_positions(:one)
  end

  test "should get index" do
    get watch_positions_url
    assert_response :success
  end

  test "should get new" do
    get new_watch_position_url
    assert_response :success
  end

  test "should create watch_position" do
    assert_difference("WatchPosition.count") do
      post watch_positions_url, params: { watch_position: { latitude: @watch_position.latitude, longitude: @watch_position.longitude } }
    end

    assert_redirected_to watch_position_url(WatchPosition.last)
  end

  test "should show watch_position" do
    get watch_position_url(@watch_position)
    assert_response :success
  end

  test "should get edit" do
    get edit_watch_position_url(@watch_position)
    assert_response :success
  end

  test "should update watch_position" do
    patch watch_position_url(@watch_position), params: { watch_position: { latitude: @watch_position.latitude, longitude: @watch_position.longitude } }
    assert_redirected_to watch_position_url(@watch_position)
  end

  test "should destroy watch_position" do
    assert_difference("WatchPosition.count", -1) do
      delete watch_position_url(@watch_position)
    end

    assert_redirected_to watch_positions_url
  end
end
