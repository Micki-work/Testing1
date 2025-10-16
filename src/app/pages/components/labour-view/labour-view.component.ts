import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-labour-view',
  templateUrl: './labour-view.component.html',
  styleUrl: './labour-view.component.scss'
})
export class LabourViewComponent {
  id:any;
  user: string;
  iframeUrl: SafeResourceUrl;

 constructor(private _sanitizer: DomSanitizer,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.queryParams['id'];
    this.user = this.route.snapshot.queryParams['user'];
    const url =environment.url+'GateProcess/GetLaborCardPrint/?id='+ this.id;
    this.iframeUrl = this._sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
