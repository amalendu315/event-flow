import { AppLayout } from "../../components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export default function TermsOfServicePage() {
  return (
    <AppLayout>
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Terms of Service
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground">
              <p>Last Updated: {new Date().toLocaleDateString()}</p>

              <h2 className="text-xl font-semibold text-foreground">
                1. Agreement to Terms
              </h2>
              <p>
                By using our services, you agree to be bound by these Terms. If
                you don’t agree to be bound by these Terms, do not use the
                services.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                2. Privacy Policy
              </h2>
              <p>
                Please refer to our Privacy Policy for information on how we
                collect, use and disclose information from our users. You
                acknowledge and agree that your use of the Services is subject
                to our Privacy Policy.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                3. Changes to Terms or Services
              </h2>
              <p>
                We may update the Terms at any time, in our sole discretion. If
                we do so, we’ll let you know either by posting the updated Terms
                on the Site or through other communications. It’s important that
                you review the Terms whenever we update them or you use the
                Services.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                4. Who May Use the Services
              </h2>
              <p>
                You may use the Services only if you are 18 years or older and
                capable of forming a binding contract with EventFlow and are not
                barred from using the Services under applicable law.
              </p>

              <h2 className="text-xl font-semibold text-foreground">
                5. Termination
              </h2>
              <p>
                We may terminate or suspend your access to and use of the
                Services, at our sole discretion, at any time and without notice
                to you.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </AppLayout>
  );
}
