import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCMSContent } from "@/hooks/useCMSContent";

const Contact = () => {
  const { toast } = useToast();
  const { content, loading } = useCMSContent();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    venue: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() ||
        !formData.eventDate.trim() || !formData.eventType.trim() || !formData.venue.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before submitting.",
        variant: "destructive",
      });
      return;
    }

    // Validate recipient email from CMS
    const recipientEmail = content.contact.email;
    console.log('Recipient email from CMS:', recipientEmail);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!recipientEmail || !emailRegex.test(recipientEmail)) {
      toast({
        title: "Email Configuration Error",
        description: "Invalid recipient email address in CMS settings. Please contact the site administrator.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Use FormSubmit.co but add activation URL parameter to avoid verification loop
      const formBody = new FormData();
      formBody.append('name', formData.name);
      formBody.append('email', formData.email);
      formBody.append('phone', formData.phone);
      formBody.append('eventDate', formData.eventDate);
      formBody.append('eventType', formData.eventType);
      formBody.append('venue', formData.venue);
      formBody.append('message', formData.message);
      formBody.append('_subject', `Booking Inquiry - ${formData.eventType} on ${formData.eventDate}`);
      formBody.append('_template', 'table');
      formBody.append('_captcha', 'false');

      const response = await fetch(`https://formsubmit.co/${recipientEmail}`, {
        method: 'POST',
        body: formBody
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: `Your booking inquiry has been sent successfully. You will receive a confirmation email shortly.`,
        });

        // Clear form on success
        setFormData({
          name: "",
          email: "",
          phone: "",
          eventDate: "",
          eventType: "",
          venue: "",
          message: ""
        });
      } else {
        throw new Error('Failed to send email');
      }

    } catch (error) {
      console.error('Email sending error:', error);
      toast({
        title: "Email Error",
        description: "Failed to send message. Please try again or contact directly.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (loading) {
    return <div className="section-padding bg-background flex items-center justify-center">Loading...</div>;
  }

  return (
    <section id="contact" className="py-20 md:py-28 section-band">
      <div className="container-max">
        <div className="text-center mb-12 md:mb-16">
          <span className="section-eyebrow">— Reservations —</span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-glow text-foreground tracking-tight">
            {content.contact.title}
          </h2>
          <div className="rule-accent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Contact Form — primary panel, 3 columns of 5 on desktop */}
          <div className="card-professional p-8 md:p-10 lg:col-span-3">
            {content.contact.formTitle && (
              <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-2 text-foreground tracking-tight">
                {content.contact.formTitle}
              </h3>
            )}
            <p className="text-sm text-muted-foreground mb-6">
              Tell me about your event. I respond personally to every inquiry.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventType">Event Type</Label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    required
                    className="mt-1 w-full px-3 h-10 bg-input border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-shadow"
                  >
                    <option value="">Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="private">Private Party</option>
                    <option value="concert">Concert</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="venue">Venue Address</Label>
                  <Input
                    id="venue"
                    name="venue"
                    value={formData.venue}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your event..."
                  className="mt-1"
                />
              </div>
              
              <Button type="submit" className="btn-primary w-full transform hover:scale-105 transition-all duration-300 shadow-lg">
                {content.contact.bookButtonText}
              </Button>
            </form>
          </div>

          {/* Contact Information — secondary panel, 2 cols of 5 */}
          <div className="space-y-6 lg:col-span-2">
            <div className="card-professional p-8">
              {content.contact.infoTitle && (
                <h3 className="text-2xl font-playfair font-bold mb-6 text-foreground tracking-tight">
                  {content.contact.infoTitle}
                </h3>
              )}

              <div className="space-y-5">
                {content.contact.emailLabel && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-full bg-accent-soft dark:bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-accent dark:text-primary" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm uppercase tracking-[0.12em]">
                        {content.contact.emailLabel}
                      </p>
                      <p className="text-muted-foreground text-base break-all">{content.contact.email}</p>
                    </div>
                  </div>
                )}

                {content.contact.phoneLabel && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-full bg-accent-soft dark:bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-accent dark:text-primary" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm uppercase tracking-[0.12em]">
                        {content.contact.phoneLabel}
                      </p>
                      <p className="text-muted-foreground text-base">{content.contact.phone}</p>
                    </div>
                  </div>
                )}

                {content.contact.locationLabel && (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-full bg-accent-soft dark:bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-accent dark:text-primary" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm uppercase tracking-[0.12em]">
                        {content.contact.locationLabel}
                      </p>
                      <p className="text-muted-foreground text-base">{content.contact.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="card-professional p-8">
              <h4 className="text-xl font-playfair font-bold mb-3 text-foreground tracking-tight">
                {content.contact.responseTimeTitle}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {content.contact.responseTime}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;