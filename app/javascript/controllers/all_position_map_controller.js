import { Controller } from "@hotwired/stimulus"
import L from 'leaflet'

// Connects to data-controller="map"
export default class extends Controller {
    static values = {
      positions: Array
    }

    static targets = ["placeholder"]

    connect() {
        import("leaflet").then(L => {
            this.map = L.map(this.placeholderTarget).setView([this.positionsValue[0].latitude, this.positionsValue[0].longitude], 18);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 50,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(this.map);
            this.markerGroup = L.layerGroup().addTo(this.map) // ピン用グループ
            this.renderMarkers()
        });
    }

    disconnect() {
      if (this.map) {
        this.map.remove(); // これがないと2回目以降の表示でエラーになります
      }
    }

  renderMarkers() {
    console.log(this.positionsValue)
    this.markerGroup.clearLayers() // 既存のピンを一旦削除
    this.positionsValue.forEach(pos => {
      L.marker([pos.latitude, pos.longitude]).addTo(this.markerGroup)
    })
    const coords = this.positionsValue.map(pos => [pos.latitude, pos.longitude]);

    //マップにラインを追加
    this.polyline = L.polyline(coords, {color: 'red'}).addTo(this.map);
    //地図のズーム調整
    this.map.fitBounds(this.polyline.getBounds());
  }
}