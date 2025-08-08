import React from 'react';
import './App.css';

export default function App() {
  return (
    <div className="bg-[#0b1f17] text-white min-h-screen">
      <header className="text-center py-10">
        <h1 className="text-4xl font-bold">Vitalverse Ventures</h1>
        <p className="mt-2 text-lg text-white/75">Healthcare Solutions & Strategic Staffing</p>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-8 text-center">
        <p>
          We combine recruitment expertise with implementation and operational strategy to deliver end-to-end healthcare solutions. Our work spans from placing top-tier talent — surgeons through support staff — to launching and optimizing healthcare facilities that drive growth.
        </p>
        <p className="mt-4">
          Our experience includes supporting FQHCs, medical nonprofits, and specialty healthcare providers with workforce planning, sourcing strategies, and employer branding. We also partner with dental implementation centers to increase revenue and streamline operations, bringing proven launch experience to every project.
        </p>
      </section>

      <section className="bg-[#112820] py-10">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Who We Serve</h2>
            <ul className="space-y-2 text-white/75">
              <li>• Dental practices, DSOs & dental implementation centers</li>
              <li>• FQHCs & community health centers</li>
              <li>• Medical nonprofits (behavioral health, public health, community clinics)</li>
              <li>• Hospitals, surgery centers & specialty clinics</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Roles We Place</h2>
            <ul className="space-y-2 text-white/75">
              <li>• Surgeons (OMFS, Ortho, General, more)</li>
              <li>• Physicians, NPs & PAs</li>
              <li>• Dental Assistants & Hygienists</li>
              <li>• Office/Practice Managers & Admin</li>
              <li>• Billing/RevCycle, Front Desk, Coordinators</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12" id="contact">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p className="mb-6 text-white/75">
          Let’s discuss how we can help your organization thrive — from talent strategies to full practice build‑outs.
        </p>
        <form action="https://formsubmit.co/tonyokochaa@gmail.com" method="POST" className="grid gap-4 max-w-lg mx-auto">
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_subject" value="New inquiry from Vitalverse Ventures site" />
          <input type="hidden" name="_next" value="https://calendly.com/vitalverseventures" />
          <input name="name" placeholder="Your name" className="p-3 rounded bg-[#0b1f17] border border-white/10" required />
          <input type="email" name="email" placeholder="Email" className="p-3 rounded bg-[#0b1f17] border border-white/10" required />
          <input name="company" placeholder="Company / Practice" className="p-3 rounded bg-[#0b1f17] border border-white/10" />
          <textarea name="message" rows="4" placeholder="What roles or solutions are you looking for?" className="p-3 rounded bg-[#0b1f17] border border-white/10" required></textarea>
          <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded">Send</button>
        </form>
      </section>
    </div>
  );
}
