"use client";

import { Search } from "lucide-react";

export function SearchFilters() {
  return (
    <form className="filter-bar">
      <div className="field">
        <label htmlFor="locality">Locality</label>
        <input id="locality" placeholder="MVP Colony" />
      </div>
      <div className="field">
        <label htmlFor="type">Type</label>
        <select id="type" defaultValue="">
          <option value="">Any</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Plot</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="budget">Budget</label>
        <select id="budget" defaultValue="">
          <option value="">Any</option>
          <option>Under 50L</option>
          <option>50L to 1Cr</option>
          <option>1Cr+</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="status">Status</label>
        <select id="status" defaultValue="">
          <option value="">Any</option>
          <option>Ready</option>
          <option>Under Construction</option>
          <option>Resale</option>
        </select>
      </div>
      <button className="btn btn-primary" type="submit"><Search size={18} /> Search</button>
    </form>
  );
}
