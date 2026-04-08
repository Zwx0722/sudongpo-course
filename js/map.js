/**
 * 地图模块 - 使用Leaflet
 */

let mainMap = null;
let markers = [];

function initMap() {
    const mapContainer = document.getElementById('main-map');
    if (!mapContainer) return;

    // 创建地图，中心点在中国中部
    mainMap = L.map('main-map', {
        center: [30, 110],
        zoom: 5,
        scrollWheelZoom: false
    });

    // 添加地图图层（使用高德地图瓦片）
    L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        subdomains: ['1', '2', '3', '4'],
        attribution: '&copy; 高德地图'
    }).addTo(mainMap);

    // 添加所有地点标记
    addLocationMarkers();

    // 绘制路线
    drawTravelRoute();
}

function addLocationMarkers() {
    const locations = SU_DONGPO_DATA.locations;

    // 标记颜色
    const markerColors = {
        'birth': '#5B8C5A',
        'work': '#4682B4',
        'exile': '#8B2323',
        'travel': '#20B2AA',
        'death': '#7B68EE'
    };

    locations.forEach(location => {
        const color = markerColors[location.type] || '#8B2323';

        // 创建自定义图标
        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                width: 20px;
                height: 20px;
                background-color: ${color};
                border: 3px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            "></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });

        const marker = L.marker(location.coordinates, { icon: icon })
            .addTo(mainMap);

        // 弹出内容
        const popupContent = `
            <div class="map-popup">
                <h4>${location.name}</h4>
                <p><strong>今：</strong>${location.modernName}</p>
                <p><strong>时间：</strong>${location.years}</p>
                <p><strong>年龄：</strong>${location.ageRange}</p>
                <p>${location.description}</p>
                ${location.majorWorks.length > 0 ?
                    `<p><strong>名作：</strong>${location.majorWorks.join('、')}</p>` : ''}
            </div>
        `;

        marker.bindPopup(popupContent);
        markers.push(marker);
    });
}

function drawTravelRoute() {
    const locations = SU_DONGPO_DATA.locations;
    const coordinates = locations.map(loc => loc.coordinates);

    // 绘制路线
    const polyline = L.polyline(coordinates, {
        color: '#8B2323',
        weight: 2,
        opacity: 0.6,
        dashArray: '5, 10'
    }).addTo(mainMap);
}
