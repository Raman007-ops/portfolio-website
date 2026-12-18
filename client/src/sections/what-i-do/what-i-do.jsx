import './what-i-do.css';

function WhatIDo() {
  const products = [
    {
      id: 1,
      title: 'Customer Website',
      subtitle: 'your online front desk',
      description: 'a website that actually brings in customers, not one that just sits there looking pretty.',
      features: [
        'business websites',
        'landing pages',
        'service websites',
        'portfolio websites',
        'product catalog websites',
      ],
      cta: 'see what you get →',
      ctaLink: '#contact',
    },
    {
      id: 2,
      title: 'Business OS',
      subtitle: 'run the whole business from one screen',
      description: 'ditch the notebooks and the 14 excel sheets. stock, billing, suppliers and profit, all in one place.',
      features: [
        'purchases + suppliers',
        'inventory + stock tracking',
        'sales + billing',
        'retailer + customer accounts',
        'revenue + profit reports',
        'payment dues',
        'business analytics',
      ],
      cta: 'see what you get →',
      ctaLink: '#contact',
    },
    {
      id: 3,
      title: 'ClientFlow',
      subtitle: 'never lose a lead again',
      description: 'every enquiry tracked, every follow-up reminded. so leads stop slipping through the cracks.',
      features: [
        'lead management + customer database',
        'follow-up reminders + automated follow-ups',
        'sales pipeline',
        'whatsapp + email notifications',
        'staff assignment',
        'conversion analytics',
        'automated follow-ups',
      ],
      cta: 'see what you get →',
      ctaLink: '#contact',
    },
  ];

  return (
    <section id="what-i-do" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">what i can do for you</h2>
          <p className="section-sub">three things. pick one. or all three, i don't judge.</p>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-number">{String(product.id).padStart(2, '0')}</div>
              <div className="product-content">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-subtitle">{product.subtitle}</p>
                <p className="product-description">{product.description}</p>
                <ul className="product-features">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a href={product.ctaLink} className="product-cta">
                  {product.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="products-note">
          not sure which one you need? tell me your problem. i'll tell you.
        </p>
        <a href="#contact" className="btn btn-primary tell-problem">
          tell me your problem →
        </a>
      </div>
    </section>
  );
}

export default WhatIDo;