import { Component, inject } from '@angular/core';
import { AuthCustomService } from '../auth-custom.service';
import { RouterLink } from '@angular/router';
import { NgIf , AsyncPipe} from '@angular/common';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
auth = inject(AuthCustomService);
}
