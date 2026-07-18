import { useEffect } from 'react';
import { Product } from '../types';

interface SEOProps {
  currentPage: string;
  products: Product[];
  selectedProductId?: string;
  selectedCategory?: string;
}

export default function SEO({ currentPage, products, selectedProductId, selectedCategory }: SEOProps) {
  useEffect(() => {
    // 1. Determine metadata based on current page
    let title = 'SWOO TECH MART - Premium Electronics, Gadgets & Lifestyle Products';
    let description = 'Shop the best electronic gadgets, mini fans, luxury jewelry, lifestyle items, and gifts at SWOO TECH MART. Fast shipping, secure payment, and exclusive offers!';
    let keywords = 'swoo tech mart, ecommerce bangladesh, premium gadgets, mini fans, luxury jewelry, buy electronics online, best gift items, secure shopping';
    let ogType = 'website';
    let ogImage = 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=600&auto=format&fit=crop'; // fallback premium tech image
    let productData: any = null;

    if (currentPage === 'home') {
      title = 'SWOO TECH MART | Premium Gadgets, Mini Fans & Luxury Jewelry';
      description = 'Welcome to SWOO TECH MART! Explore our premium selection of top tech gadgets, mini portable fans, luxury jewelry sets, and custom lifestyle decor.';
    } else if (currentPage === 'shop') {
      if (selectedCategory) {
        title = `Buy ${selectedCategory} Online | SWOO TECH MART Shop`;
        description = `Browse our exclusive collection of ${selectedCategory} at SWOO TECH MART. Premium quality, best market rates, secure checkout and home delivery guaranteed.`;
        keywords = `${selectedCategory.toLowerCase()}, buy ${selectedCategory.toLowerCase()}, swoo tech mart, online shop`;
      } else {
        title = 'Shop Electronic Gadgets, Accessories & Gifts | SWOO TECH MART';
        description = 'Discover our full catalog of smart gadgets, high-fidelity headphones, lifestyle accessories, and amazing gifts with flat discounts!';
      }
    } else if (currentPage === 'detail' && selectedProductId) {
      const product = products.find((p) => p.id === selectedProductId);
      if (product) {
        title = `${product.name} - Buy Online at Best Price | SWOO TECH MART`;
        description = `${product.name} in category ${product.category}. ${product.description || 'Premium store item crafted with fine details and quality materials. Buy now with fast delivery!'}`;
        keywords = `${product.name.toLowerCase()}, ${product.category.toLowerCase()}, buy ${product.name.toLowerCase()} online, tech mart bangladesh`;
        ogType = 'product';
        if (product.image) {
          ogImage = product.image;
        }
        productData = {
          name: product.name,
          image: product.image,
          description: product.description || 'Premium store item from SWOO TECH MART.',
          sku: product.id,
          offers: {
            price: product.price,
            priceCurrency: 'BDT',
            availability: 'https://schema.org/InStock',
          }
        };
      }
    } else if (currentPage === 'about') {
      title = 'About Us | Our Story & Premium Values - SWOO TECH MART';
      description = 'Learn more about SWOO TECH MART. Our mission is to deliver elite quality gadgets, luxury jewelry, and unmatched customer service in Bangladesh.';
    } else if (currentPage === 'contact') {
      title = 'Contact Us | 24/7 Support Hotline - SWOO TECH MART';
      description = 'Have questions or need assistance? Reach out to SWOO TECH MART customer support. Call our hotline at 1-800-555-0199 or email us anytime.';
    } else if (currentPage === 'cart') {
      title = 'Your Shopping Cart | Review Items - SWOO TECH MART';
      description = 'Review the items in your shopping cart. Secure your items, complete check out, and take advantage of our lightning fast delivery!';
    } else if (currentPage === 'checkout') {
      title = 'Secure Checkout | Complete Your Order - SWOO TECH MART';
      description = 'Complete your secure checkout at SWOO TECH MART. Input your billing details, select cash on delivery or payment portal to finalize purchase.';
    } else if (currentPage === 'dashboard') {
      title = 'User Dashboard & Admin Controls | SWOO TECH MART';
      description = 'Manage your account, track active orders, or manage platform products and categories instantly through the SWOO portal.';
    }

    // 2. Set Page Title
    document.title = title;

    // 3. Update Meta Tags Helper function
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', 'SWOO TECH MART Team');
    updateMetaTag('robots', 'index, follow');

    // Open Graph (Social Sharing) Meta Tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:url', window.location.href, true);
    updateMetaTag('og:site_name', 'SWOO TECH MART', true);

    // Twitter Card Meta Tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);

    // 4. Update Canonical Link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', window.location.href);

    // 5. Schema.org JSON-LD Structured Data
    // Remove any existing dynamic schema script first
    const existingSchema = document.getElementById('seo-structured-data');
    if (existingSchema) {
      existingSchema.remove();
    }

    // Prepare schema content
    let schemaJson: any = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${window.location.origin}/#website`,
          url: window.location.origin,
          name: 'SWOO TECH MART',
          description: 'A premium electronic gadgets and lifestyle decor platform.',
          publisher: {
            '@type': 'Organization',
            name: 'SWOO TECH MART',
            logo: {
              '@type': 'ImageObject',
              url: ogImage
            }
          }
        },
        {
          '@type': 'Store',
          '@id': `${window.location.origin}/#store`,
          name: 'SWOO TECH MART',
          url: window.location.origin,
          image: ogImage,
          telephone: '1-800-555-0199',
          priceRange: '৳৳',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Swoo Plaza, Level 4',
            addressLocality: 'Dhaka',
            postalCode: '1212',
            addressCountry: 'BD'
          }
        }
      ]
    };

    // If on a specific product page, add the product schema
    if (currentPage === 'detail' && productData) {
      schemaJson['@graph'].push({
        '@type': 'Product',
        name: productData.name,
        image: productData.image,
        description: productData.description,
        sku: productData.sku,
        mpn: productData.sku,
        brand: {
          '@type': 'Brand',
          name: 'SWOO'
        },
        offers: {
          '@type': 'Offer',
          url: window.location.href,
          priceCurrency: productData.offers.priceCurrency,
          price: productData.offers.price,
          itemCondition: 'https://schema.org/NewCondition',
          availability: productData.offers.availability,
          seller: {
            '@type': 'Organization',
            name: 'SWOO TECH MART'
          }
        }
      });
    }

    const script = document.createElement('script');
    script.id = 'seo-structured-data';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schemaJson);
    document.head.appendChild(script);

  }, [currentPage, products, selectedProductId, selectedCategory]);

  return null; // pure headless behavior
}
