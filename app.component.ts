import { Component, OnInit } from '@angular/core';
import { BlogService } from './services/blog.service';
import { BlogPost } from './models/blog-post.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Blog Angular de Elton';
  posts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];
  selectedCategory = 'all';
  searchTerm = '';
  categories = ['all', 'frontend', 'backend', 'design'];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.posts = this.blogService.getPosts();
    this.filterPosts();
  }

  filterPosts(): void {
    this.filteredPosts = this.blogService.filterPosts(
      this.posts,
      this.selectedCategory,
      this.searchTerm
    );
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.filterPosts();
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.filterPosts();
  }
}
