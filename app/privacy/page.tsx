import { AppLayout } from "../../components/AppLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

export default function PrivacyPolicyPage() {
  return (
    <AppLayout>
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Privacy Policy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground">
              <p>Last Updated: {new Date().toLocaleDateString()}</p>

              <h2 className="text-xl font-semibold text-foreground">
                1. Introduction
              </h2>
              <p>
                Welcome to EventFlow. We are committed to protecting your
                personal information and your right to privacy. If you have any
                questions or concerns about our policy, or our practices with
                regards to your personal information, please contact us.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                2. Information We Collect
              </h2>
              <p>
                We collect personal information that you voluntarily provide to
                us when you register on the website, express an interest in
                obtaining information about us or our products and services,
                when you participate in activities on the website or otherwise
                when you contact us.
              </p>
              <p>
                The personal information that we collect depends on the context
                of your interactions with us and the website, the choices you
                make and the products and features you use. The personal
                information we collect may include the following: Name, Email
                Address, Payment Information.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                3. How We Use Your Information
              </h2>
              <p>
                We use personal information collected via our website for a
                variety of business purposes described below. We process your
                personal information for these purposes in reliance on our
                legitimate business interests, in order to enter into or perform
                a contract with you, with your consent, and/or for compliance
                with our legal obligations.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                4. Will Your Information Be Shared With Anyone?
              </h2>
              <p>
                We only share information with your consent, to comply with
                laws, to provide you with services, to protect your rights, or
                to fulfill business obligations.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                5. How Long Do We Keep Your Information?
              </h2>
              <p>
                We keep your information for as long as necessary to fulfill the
                purposes outlined in this privacy policy unless otherwise
                required by law.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </AppLayout>
  );
}
