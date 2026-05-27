import {
  HelpCircle,
  BookOpen,
  MessageCircle,
} from "lucide-react";

import AppShell from "../components/layout/AppShell";

import PageHeader from "../components/common/PageHeader";

import Card from "../components/common/Card";

const HelpPage = () => {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          title="Help Center"
          description="Find guidance, support, and onboarding resources."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-blue-50
                flex items-center justify-center
              "
            >
              <BookOpen className="text-blue-600" />
            </div>

            <h3
              className="
                text-xl
                font-bold
                mt-6
                text-slate-900
              "
            >
              Documentation
            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">
              Learn how to manage books, collections, and analytics effectively.
            </p>
          </Card>

          <Card className="p-6">
            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-emerald-50
                flex items-center justify-center
              "
            >
              <MessageCircle className="text-emerald-600" />
            </div>

            <h3
              className="
                text-xl
                font-bold
                mt-6
                text-slate-900
              "
            >
              Support
            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">
              Reach out to our support team for technical help and onboarding assistance.
            </p>
          </Card>

          <Card className="p-6">
            <div
              className="
                w-14 h-14
                rounded-2xl
                bg-purple-50
                flex items-center justify-center
              "
            >
              <HelpCircle className="text-purple-600" />
            </div>

            <h3
              className="
                text-xl
                font-bold
                mt-6
                text-slate-900
              "
            >
              FAQs
            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">
              Discover answers to common questions about the platform and features.
            </p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
};

export default HelpPage;