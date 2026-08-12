import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Heading,
  Text,
  Link,
  Button,
  Hr,
  Tailwind,
} from "@react-email/components";
import { formatPrice } from "../../app/property/[id]/page";

interface InquiryEmailProps {
  senderEmail: string;
  senderName: string;
  senderPhone: string;
  ownerName: string;
  message: string;
  propertyTitle: string;
  propertyPrice: string;
}

const RealEstateInquiryEmail = ({
  senderEmail,
  senderName,
  senderPhone,
  ownerName,
  message,
  propertyPrice,
  propertyTitle,
}: InquiryEmailProps) => {
  return (
    <Html lang="en" dir="ltr">
      <Tailwind>
        <Head />
        <Preview>
          New Property Inquiry from {senderName} - {propertyTitle}
        </Preview>

        <Body className="bg-gray-100 font-sans py-10">
          <Section>
            <Text>Dear {ownerName},</Text>
          </Section>

          <Container className="bg-white rounded-lg shadow-sm max-w-150 mx-auto p-8">
            {/* Header */}

            <Section className="text-center mb-8">
              <Heading className="text-[24px] font-bold text-gray-900 m-0 mb-2">
                New Property Inquiry
              </Heading>
              <Text className="text-[16px] text-gray-600 m-0">
                You have received a new inquiry from a potential client
              </Text>
            </Section>

            {/* Property Information */}
            <Section className="mb-8 p-5 bg-gray-50 rounded-lg">
              <Heading className="text-[18px] font-semibold text-gray-900 m-0 mb-4">
                Property Details
              </Heading>

              <Text className="text-[16px] font-semibold text-gray-900 m-0 mb-2">
                {propertyTitle}
              </Text>
              <Text className="text-[16px] font-semibold text-blue-600 m-0">
                {formatPrice(propertyPrice)}
              </Text>
            </Section>

            {/* Inquirer Information */}
            <Section className="mb-8">
              <Heading className="text-[18px] font-semibold text-gray-900 m-0 mb-4">
                Contact Information
              </Heading>

              <Text className="text-[14px] text-gray-700 m-0 mb-2">
                <strong>Name:</strong> {senderName}
              </Text>
              <Text className="text-[14px] text-gray-700 m-0 mb-2">
                <strong>Email:</strong>{" "}
                <Link
                  href={`mailto:${senderEmail}`}
                  className="text-blue-600 underline"
                >
                  {senderEmail}
                </Link>
              </Text>
              <Text className="text-[14px] text-gray-700 m-0 mb-4">
                <strong>Phone:</strong>{" "}
                <Link
                  href={`tel:${senderPhone}`}
                  className="text-blue-600 underline"
                >
                  {senderPhone}
                </Link>
              </Text>
            </Section>

            {/* Inquiry Message */}
            <Section className="mb-8">
              <Heading className="text-[18px] font-semibold text-gray-900 m-0 mb-4">
                Message
              </Heading>
              <Text className="text-[14px] text-gray-700 leading-5.5 m-0 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                {message}
              </Text>
            </Section>

            {/* Action Buttons */}
            <Section className="text-center mb-8">
              <Button
                href={`mailto:${senderEmail}?subject=Re: Inquiry about ${propertyTitle}`}
                className="bg-blue-600 text-white px-6 py-3 rounded-md text-[14px] font-semibold no-underline box-border mr-3 mb-3"
              >
                Reply to Inquiry
              </Button>
            </Section>

            <Hr className="border-gray-200 my-6" />

            {/* Footer */}
            <Section className="text-center">
              <Text className="text-[12px] text-gray-500 m-0 mb-2">
                &copy; {new Date().getFullYear()}, All rights reserved.
              </Text>
              <Text className="text-[12px] text-gray-500 m-0">
                123 Real Estate Avenue, Property City, PC 12345
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default RealEstateInquiryEmail;
