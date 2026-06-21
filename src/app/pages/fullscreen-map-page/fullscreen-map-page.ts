import { AfterViewInit, Component, effect, ElementRef, signal, viewChild } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import mapboxgl from 'mapbox-gl';
import { DecimalPipe, JsonPipe } from '@angular/common';

mapboxgl.accessToken = environment.mapboxKey;

@Component({

  selector: 'app-fullscreen-map-page',

  imports: [DecimalPipe, JsonPipe],

  templateUrl: './fullscreen-map-page.html',

  styles : `

    div
    {
      width: 100vw;
      height: calc(100vh - 64px);
    }

    #controls
    {
      background-color: white;
      padding: 10px;
      border-radius: 5px;
      position: fixed;
      bottom: 25px;
      right: 20px;
      z-index: 9999;
      box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
      width: 250px;
    }
  `
})

export class FullscreenMapPage implements AfterViewInit{

  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  zoom = signal(14);
  coordenadas = signal({
    lng: -98.2062,
    lat: 19.0413,
  });

  zoomEfect = effect(()=> {
    if(!this.map()) return;

    this.map()?.setZoom(this.zoom());
  });

  async ngAfterViewInit()
  {
    if (!this.divElement()?.nativeElement) return;
    if(this.map()) return;

    await new Promise((resolve)=> setTimeout(resolve, 80));

    const element = this.divElement()!.nativeElement;
    const {lat, lng} = this.coordenadas();


    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: [lng, lat], // starting position [lng, lat]
      zoom: this.zoom(), // starting zoom
    });

    map.on('load', ()=> {
      map.resize();
    })

    this.mapListeners(map);
  }

  mapListeners(map: mapboxgl.Map)
  {
    map.on('zoomend', (event)=> {
      const newZoom = event.target.getZoom();
      this.zoom.set(newZoom);
    })
    map.on('moveend', () => {
      const center = map.getCenter();
      this.coordenadas.set(center);
    })

    map.addControl(new mapboxgl.FullscreenControl());
        map.addControl(new mapboxgl.NavigationControl());
            map.addControl(new mapboxgl.ScaleControl());

    this.map.set(map);
  }
  cambiarASatellite()
  {
    const mapaActual = this.map(); // Obtenemos el valor del Signal
    if (!mapaActual) return;
    mapaActual.setStyle('mapbox://styles/mapbox/satellite-streets-v12');
  }
}
