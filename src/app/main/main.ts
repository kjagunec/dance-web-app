import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}
