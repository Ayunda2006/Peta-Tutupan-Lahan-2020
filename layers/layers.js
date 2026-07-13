var wms_layers = [];


        var lyr_PetaDasar_0 = new ol.layer.Tile({
            'title': 'Peta Dasar',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_TutupanLahan2020_1 = new ol.format.GeoJSON();
var features_TutupanLahan2020_1 = format_TutupanLahan2020_1.readFeatures(json_TutupanLahan2020_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahan2020_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahan2020_1.addFeatures(features_TutupanLahan2020_1);
var lyr_TutupanLahan2020_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahan2020_1, 
                style: style_TutupanLahan2020_1,
                popuplayertitle: 'Tutupan Lahan 2020',
                interactive: true,
    title: 'Tutupan Lahan 2020<br />\
    <img src="styles/legend/TutupanLahan2020_1_0.png" /> Awan<br />\
    <img src="styles/legend/TutupanLahan2020_1_1.png" /> Badan Air<br />\
    <img src="styles/legend/TutupanLahan2020_1_2.png" /> Lahan Kosong<br />\
    <img src="styles/legend/TutupanLahan2020_1_3.png" /> Lahan Pertanian<br />\
    <img src="styles/legend/TutupanLahan2020_1_4.png" /> Lahan Terbangun<br />\
    <img src="styles/legend/TutupanLahan2020_1_5.png" /> Rawa<br />\
    <img src="styles/legend/TutupanLahan2020_1_6.png" /> Semak Belukar<br />\
    <img src="styles/legend/TutupanLahan2020_1_7.png" /> Vegetasi<br />\
    <img src="styles/legend/TutupanLahan2020_1_8.png" /> <br />' });
var format_BatasKabupaten_2 = new ol.format.GeoJSON();
var features_BatasKabupaten_2 = format_BatasKabupaten_2.readFeatures(json_BatasKabupaten_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_2.addFeatures(features_BatasKabupaten_2);
var lyr_BatasKabupaten_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_2, 
                style: style_BatasKabupaten_2,
                popuplayertitle: 'Batas Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/BatasKabupaten_2.png" /> Batas Kabupaten'
            });

lyr_PetaDasar_0.setVisible(true);lyr_TutupanLahan2020_1.setVisible(true);lyr_BatasKabupaten_2.setVisible(true);
var layersList = [lyr_PetaDasar_0,lyr_TutupanLahan2020_1,lyr_BatasKabupaten_2];
lyr_TutupanLahan2020_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Luas Wilayah (m2)', 'TLahan': 'Tutupan Lahan', });
lyr_BatasKabupaten_2.set('fieldAliases', {'ID': 'ID', 'Kabupaten_': 'Kabupaten_', 'kode': 'kode', 'Ibukota': 'Ibukota', 'Dsr_Hukum': 'Dsr_Hukum', 'Provinsi': 'Provinsi', 'Bupati_Wal': 'Bupati_Wal', 'Wakil': 'Wakil', 'Batas_Utar': 'Batas_Utar', 'Batas_Sela': 'Batas_Sela', 'Batas_Bara': 'Batas_Bara', 'Batas_Timu': 'Batas_Timu', 'Lmb_Geo': 'Lmb_Geo', });
lyr_TutupanLahan2020_1.set('fieldImages', {'OBJECTID': 'Hidden', 'gridcode': 'Hidden', 'Shape_Leng': 'Hidden', 'Shape_Area': 'TextEdit', 'TLahan': 'TextEdit', });
lyr_BatasKabupaten_2.set('fieldImages', {'ID': 'Hidden', 'Kabupaten_': 'Hidden', 'kode': 'Hidden', 'Ibukota': 'Hidden', 'Dsr_Hukum': 'Hidden', 'Provinsi': 'Hidden', 'Bupati_Wal': 'Hidden', 'Wakil': 'Hidden', 'Batas_Utar': 'Hidden', 'Batas_Sela': 'Hidden', 'Batas_Bara': 'Hidden', 'Batas_Timu': 'Hidden', 'Lmb_Geo': 'Hidden', });
lyr_TutupanLahan2020_1.set('fieldLabels', {'Shape_Area': 'inline label - always visible', 'TLahan': 'inline label - always visible', });
lyr_BatasKabupaten_2.set('fieldLabels', {});
lyr_BatasKabupaten_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});