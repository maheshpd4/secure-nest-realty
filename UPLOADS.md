# Image Upload Guide

## Current Vizag landing image

The landing page uses:

```text
public/images/vizag.png
```

This file is copied from:

```text
C:\Users\mahesh\Downloads\Near Bhogapuram 1.2 acre\Vizag.png
```

Because it is inside `public`, Next.js serves it at:

```text
/images/vizag.png
```

## Where to upload property photos

For a public deployed site, use one of these:

1. **Cloudinary free tier** for listing photos. Recommended for property images because the free tier has generous storage and bandwidth.
2. **Supabase Storage** for seller documents and lower-volume images.
3. **Local `public/images/properties` folder** only for testing or a small static launch.

## Local testing path

Create this folder:

```text
public/images/properties
```

Place property images there, for example:

```text
public/images/properties/bhogapuram-land-1.png
public/images/properties/bhogapuram-land-2.png
```

Then use these URLs in property records:

```text
/images/properties/bhogapuram-land-1.png
/images/properties/bhogapuram-land-2.png
```

Current Bhogapuram property files:

```text
/images/properties/near-bhogapuram-1-2-acre-land-01.jpeg
/images/properties/near-bhogapuram-1-2-acre-land-02.jpeg
/images/properties/near-bhogapuram-1-2-acre-land-03.jpeg
/images/properties/near-bhogapuram-1-2-acre-land-04.jpeg
/images/properties/near-bhogapuram-1-2-acre-land-05.jpeg
/videos/near-bhogapuram-1-2-acre-land.mp4
```

## Live property records

The dummy listings have been removed. Add real listings in Supabase using the `properties` and `property_images` tables from `supabase/schema.sql`.

Recommended flow:

1. Upload photos to Cloudinary.
2. Copy the secure image URLs.
3. Insert property details into `properties`.
4. Insert image URLs into `property_images`.
5. Mark the property `published = true` when ready.
