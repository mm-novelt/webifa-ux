import { Routes } from '@angular/router';
import { AfpShellComponent } from './feature/afp/shell/afp.shell';
import { AfpCasesLinelistComponent } from './feature/afp/cases-linelist/afp.cases.linelist';
import { AfpSpecimensLinelistComponent } from './feature/afp/specimens-linelist/afp.specimens.linelist';
import { EsShellComponent } from './feature/es/shell/es.shell';
import { EsSampleLinelistComponent } from './feature/es/samples-linelist/es.sample.linelist';
import { EsSiteLinelistComponent } from './feature/es/sites-linelist/es.site.linelist';
import { IvdpvShellComponent } from './feature/ivdpv/shell/ivdpv.shell';
import { IvdpvCasesLinelistComponent } from './feature/ivdpv/cases-linelist/ivdpv.cases.linelist';
import { IvdpvFollowupLinelistComponent } from './feature/ivdpv/followup-linelist/ivdpv.followup.linelist';
import { IvdpvSpecimensLinelistComponent } from './feature/ivdpv/specimens-linelist/ivdpv.specimens.linelist';
import { ExportConfigModalComponent } from './shared/components/export-config-modal.component';

export const routes: Routes = [
  { path: '', redirectTo: 'afp/cases/linelist', pathMatch: 'full' },
  {
    path: 'afp',
    component: AfpShellComponent,
    children: [
      { path: '', redirectTo: 'cases/linelist', pathMatch: 'full' },
      { path: 'cases/linelist', component: AfpCasesLinelistComponent },
      { path: 'specimens/linelist', component: AfpSpecimensLinelistComponent },
      { path: 'specimens/linelist/:epid', component: AfpSpecimensLinelistComponent },
    ],
  },
  {
    path: 'es',
    component: EsShellComponent,
    children: [
      { path: '', redirectTo: 'samples/linelist', pathMatch: 'full' },
      { path: 'samples/linelist', component: EsSampleLinelistComponent },
      { path: 'sites/linelist', component: EsSiteLinelistComponent },
      { path: 'sites/linelist/:siteName', component: EsSiteLinelistComponent },
    ],
  },
  {
    path: 'ivdpv',
    component: IvdpvShellComponent,
    children: [
      { path: '', redirectTo: 'cases/linelist', pathMatch: 'full' },
      { path: 'cases/linelist', component: IvdpvCasesLinelistComponent },
      { path: 'followup/linelist', component: IvdpvFollowupLinelistComponent },
      { path: 'followup/linelist/:epid', component: IvdpvFollowupLinelistComponent },
      { path: 'specimens/linelist', component: IvdpvSpecimensLinelistComponent },
      { path: 'specimens/linelist/:epid', component: IvdpvSpecimensLinelistComponent },
    ],
  },
  { path: 'export-config', component: ExportConfigModalComponent, outlet: 'modal' },
];
