import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
    static targets = ["container", "latitude", "longitude"]

    async connect() {
        // googleオブジェクトが読み込まれるのを待つ
        if (typeof google === "undefined") {
            // まだ読み込まれていない場合は、ロード完了を待つ
            await new Promise((resolve) => window.addEventListener("load", resolve));
        }
        await this.initMap();
    }

    async initMap() {
        // .trim() を追加して、HTML上の余計な空白を除去してから数値化する
        const lat = Number(this.latitudeTarget.textContent.trim());
        const lng = Number(this.longitudeTarget.textContent.trim());

        console.log("Marker Position:", lat, lng); // ここで正しい数値が出ているか確認

        if (isNaN(lat) || isNaN(lng)) return;

        const center = { lat, lng };

        // 1. 地図の初期化
        this.map = new google.maps.Map(this.containerTarget, {
            center: center,
            zoom: 15,
            mapId: "DEMO_MAP_ID"
        });

        try {
            // 2. マーカーライブラリを明示的にインポート
            const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

            // 3. マーカーの作成
            this.marker = new AdvancedMarkerElement({
                map: this.map,
                position: center,
                title: "投稿場所"
            });
        } catch (error) {
            console.error("AdvancedMarkerの読み込みに失敗しました:", error);
            // 念のため、古いマーカーでフォールバック（予備）
            this.marker = new google.maps.Marker({
                map: this.map,
                position: center
            });
        }
    }
}