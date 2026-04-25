import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login-placeholder',
  imports: [MatButtonModule, RouterLink],
  templateUrl: './login-placeholder.html',
  styleUrl: './login-placeholder.scss',
})
export class LoginPlaceholder {}
