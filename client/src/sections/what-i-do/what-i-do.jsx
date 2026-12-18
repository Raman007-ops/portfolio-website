import './what-i-do.css';

function WhatIDo() {
  const products = [
    {
      num: '01',
      name: 'customer website',
      pitch: 'your online front desk.',
      audience: 'local businesses · agencies · companies',
      outcome:
        'a clean, fast website that makes it easy for people to find you and get in touch.',
      inside: 'business sites · landing pages · service sites · portfolios · catalogs',
    },
    {
      num: '02',
      name: 'business os',
      pitch: 'run the whole business from one screen.',
      audience:
        'daily distributors · fmcg wholesalers · paint distributors · building material suppliers · retailers',
      outcome:
        "know what's in stock, who owes you, and whether you're actually making a profit.",
      inside:
        'stock · sales & billing · suppliers & purchases · customer accounts & dues · profit reports',
    },
    {
      num: '03',
      name: 'clientflow',
      pitch: 'never lose a lead again.',
      audience: 'any business that gets customers through enquiries',
      outcome:
        'no lead slips through the cracks — your team always knows who to follow up with, and when.',
      inside:
        'leads & customer database · follow-up reminders · sales pipeline · whatsapp & email alerts · staff assignment · conversion analytics',
    },
  ];

  return (
    <section id="what-i-do" className="section section-dark what-i-do">
      <div className="container">
        <div className="what-i-do-header">
          <h2 className="what-i-do-title">what i can do for you</h2>
          <p className="what-i-do-sub">three things. pick one. or all three, i don't judge.</p>
        </div>

        <div className="product-list">
          {products.map((product) => (
            <article key={product.name} className="product">
              <div className="product-head">
                <span className="product-num">{product.num}</span>
                <h3>{product.name}</h3>
                <p className="product-pitch">{product.pitch}</p>
              </div>
              <div className="product-detail">
                <p className="product-meta">for: {product.audience}</p>
                <p>{product.outcome}</p>
                <p className="product-meta">inside: {product.inside}</p>
              </div>
              <a className="product-cta" href="#contact">
                see what you get →
              </a>
            </article>
          ))}
        </div>

        <p className="what-i-do-note">
          not sure which one you need? tell me your problem. i'll tell you.
        </p>
        <a href="#contact" className="btn btn-primary">
          tell me your problem →
        </a>
      </div>
    </section>
  );
}

export default WhatIDo;
