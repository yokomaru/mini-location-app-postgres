import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="watch-position"
export default class extends Controller {
  static targets = ["position", "status", "latitude", "longitude"]


  // connect() {
  //   this.currentLat = null
  //   this.currentLng = null
  // }

  // disconnect() {
  //   this.stopTracking()
  // }

  startTracking() {
    console.log("on")
    if (!navigator.geolocation) {
      this.statusTarget.textContent = "お使いのブラウザは位置情報をサポートしていません。"
      return
    }

    // watchPositionを開始し、IDを保持
    this.watchId = navigator.geolocation.watchPosition(
      this.success.bind(this),
      this.error.bind(this),
      {
        enableHighAccuracy: true, // 高精度モード（GPS使用）
        timeout: 10000,           // タイムアウト設定
        maximumAge: 0             // キャッシュを利用しない
      }
    )
  }

  stopTracking() {
    console.log("off")
    console.log(this.watchId)
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId)
    }
  }

  success(position) {
    const { latitude, longitude } = position.coords
    const lat = latitude.toFixed(5)
    const lng = longitude.toFixed(5)

    // ブラウザのグローバル変数に保存（インスタンスを跨いで共有可能にする）
    window.currentLat = lat
    window.currentLng = lng

    console.log(this.hasPositionTarget)
    console.log(`緯度: ${latitude.toFixed(5)}, 経度: ${longitude.toFixed(5)}`)
    // 表示の更新
    if (this.hasPositionTarget) {
      this.currentLat = latitude.toFixed(5)
      this.currentLng = longitude.toFixed(5)
      this.positionTarget.textContent = `緯度: ${latitude.toFixed(5)}, 経度: ${longitude.toFixed(5)}`
    }

    // 必要に応じてRailsのバックエンドにデータを送信（Fetch APIなど）
    // this.updateBackend(latitude, longitude)
  }

  error(err) {
    this.statusTarget.textContent = `位置情報の取得に失敗: ${err.message}`
  }

  fetchWatchPosition(event) {
    if (event) event.preventDefault()
    console.log("fetch button clicked")
    console.log(this.currentLat)
    // ターゲットが存在するかチェックしてから代入する
    if (this.hasLatitudeTarget && this.hasLongitudeTarget) {
      this.latitudeTarget.value = window.currentLat
      this.longitudeTarget.value = window.currentLng
    } else {
      console.warn("フォームの入力欄（target）が見つかりません。")
      alert("フォームが開いていないか、ターゲットが正しく設定されていません。")
    }
  }
}
