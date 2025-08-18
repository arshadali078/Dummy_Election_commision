import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import Card from "../components/Card";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    category: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri, 8:00 AM - 6:00 PM EST",
      color: "blue",
    },
    {
      icon: Mail,
      title: "Email Support",
      details: "info@electioncommission.gov",
      description: "Response within 24 hours",
      color: "green",
    },
    {
      icon: MapPin,
      title: "Office Location",
      details: "123 Democracy Avenue",
      description: "Capital City, ST 12345",
      color: "purple",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: "Monday - Friday",
      description: "8:00 AM - 5:00 PM EST",
      color: "orange",
    },
  ];

  const faqItems = [
    {
      question: "How do I register to vote?",
      answer:
        "You can register online through our voter registration page, by mail, or in person at any of our offices.",
    },
    {
      question: "Where is my polling station?",
      answer:
        "Use our polling station locator tool on the website, or contact us with your address for assistance.",
    },
    {
      question: "What ID do I need to vote?",
      answer:
        "Valid photo ID is required. Acceptable forms include driver's license, passport, or state ID card.",
    },
    {
      question: "How can I check my voter registration status?",
      answer:
        "Visit our website and use the voter registration lookup tool with your name and date of birth.",
    },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Message Sent Successfully!
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Thank you for contacting us. We've received your message and will
              respond within 1-2 business days.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Send Another Message
            </button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100">
            Get in touch with the Election Commission
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card key={index} hover className="text-center">
              <method.icon
                className={`h-12 w-12 text-${method.color}-600 mx-auto mb-4`}
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {method.title}
              </h3>
              <p className="font-medium text-gray-800">{method.details}</p>
              <p className="text-sm text-gray-600">{method.description}</p>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card title="Send us a message">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  <option value="registration">Voter Registration</option>
                  <option value="polling">Polling Information</option>
                  <option value="candidates">Candidate Information</option>
                  <option value="results">Election Results</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-semibold transition-colors flex items-center justify-center"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </button>
            </form>
          </Card>

          {/* FAQ Section */}
          <div>
            <Card title="Frequently Asked Questions">
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <MessageCircle className="h-4 w-4 mr-2 text-blue-600" />
                      {item.question}
                    </h4>
                    <p className="text-gray-600 text-sm pl-6">{item.answer}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Office Map */}
            <Card title="Visit Our Office" className="mt-6">
              <div className="space-y-4">
                <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <MapPin className="h-12 w-12 mx-auto mb-2" />
                    <p>Interactive map would be embedded here</p>
                    <p className="text-sm">
                      123 Democracy Avenue, Capital City
                    </p>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <p>
                    <strong>Public Transportation:</strong> Metro Blue Line,
                    Democracy Station
                  </p>
                  <p>
                    <strong>Parking:</strong> Free parking available on-site
                  </p>
                  <p>
                    <strong>Accessibility:</strong> Wheelchair accessible
                    entrance
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
