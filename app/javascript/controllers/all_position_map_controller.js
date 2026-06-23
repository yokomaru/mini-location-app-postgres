import { Controller } from "@hotwired/stimulus"
import L from 'leaflet'

// Connects to data-controller="map"
export default class extends Controller {
  static values = {
    positions: Array
  }
    static targets = ["placeholder"]

    connect() {
    console.log(this.positionsValue)
    console.log(this.positionsValue[0].latitude)
    console.log(this.positionsValue[0].longitude)
    // console.log(this.longitudeTarget.textContent)
        import("leaflet").then(L => {
            this.map = L.map(this.placeholderTarget).setView([this.positionsValue[0].latitude, this.positionsValue[0].longitude], 18);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 50,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(this.map);
            for (const pos of this.positionsValue) {
              console.log(pos)
              L.marker([pos.latitude, pos.longitude]).addTo(this.map);
            }
        });
    }

    disconnect() {
      if (this.map) {
        this.map.remove(); // これがないと2回目以降の表示でエラーになります
      }
    }
}