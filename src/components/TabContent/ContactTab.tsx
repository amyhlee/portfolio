import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { contactData } from '@/lib/portfolio-data';

export default function ContactTab() {
  const { email, location, socialLinks } = contactData;

  // Icon components
  const GithubIcon = () => (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );

  const LinkedInIcon = () => (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
        clipRule="evenodd"
      />
    </svg>
  );

  const EmailIcon = () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );

  const LocationIcon = () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );

  const getIconForPlatform = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'github':
        return <GithubIcon />;
      case 'linkedin':
        return <LinkedInIcon />;
      case 'email':
        return <EmailIcon />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div>
        <h2
          className="text-4xl font-bold mb-2"
          style={{ color: '#d4c5e0' }}
        >
          Get in Touch
        </h2>
        <p
          className="text-lg"
          style={{ color: '#d4c5e0', opacity: 0.8 }}
        >
          Feel free to reach out for collaborations or opportunities.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Information Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle
              className="text-2xl"
              style={{ color: '#d4c5e0' }}
            >
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Email */}
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 mt-1"
                style={{ color: '#a395b3' }}
              >
                <EmailIcon />
              </div>
              <div className="flex-1">
                <p
                  className="text-sm font-medium mb-1"
                  style={{ color: '#d4c5e0', opacity: 0.7 }}
                >
                  Email
                </p>
                <a
                  href={`mailto:${email}`}
                  className="text-base hover:underline transition-opacity hover:opacity-80"
                  style={{ color: '#d4c5e0' }}
                >
                  {email}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 mt-1"
                style={{ color: '#a395b3' }}
              >
                <LocationIcon />
              </div>
              <div className="flex-1">
                <p
                  className="text-sm font-medium mb-1"
                  style={{ color: '#d4c5e0', opacity: 0.7 }}
                >
                  Location
                </p>
                <p
                  className="text-base"
                  style={{ color: '#d4c5e0' }}
                >
                  {location}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Social Links Card */}
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle
              className="text-2xl"
              style={{ color: '#d4c5e0' }}
            >
              Connect With Me
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target={link.platform !== 'Email' ? '_blank' : undefined}
                rel={link.platform !== 'Email' ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-3 rounded-lg transition-all hover:bg-white/10"
                style={{ color: '#d4c5e0' }}
              >
                <div
                  className="flex-shrink-0"
                  style={{ color: '#a395b3' }}
                >
                  {getIconForPlatform(link.platform)}
                </div>
                <span className="text-base font-medium">
                  {link.platform}
                </span>
              </a>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
