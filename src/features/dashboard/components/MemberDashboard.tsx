"use client";

import { CircleCheck, Clock3, FileSignature } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Can, useSession } from "@/features/auth";
import {
  DocumentsTable,
  ErrorState,
  LoadingState,
  onSignDocument,
  StatCard,
  StubNotice,
  useDocumentStats,
  useDocuments,
} from "@/features/documents";
import type { Document } from "@/features/documents";

export function MemberDashboard() {
  const { data: currentUser } = useSession();
  const statsQuery = useDocumentStats();
  const awaitingQuery = useDocuments({
    status: "PENDING",
    awaitingMe: true,
    page: 1,
    pageSize: 20,
  });
  const signedQuery = useDocuments({
    page: 1,
    pageSize: 20,
  });

  const signedByCurrentUser = (document: Document) =>
    document.signers.some(
      (signer) =>
        signer.signed &&
        (signer.id === currentUser?.id ||
          signer.fullName.toLocaleLowerCase() ===
            currentUser?.fullName.toLocaleLowerCase()),
    );
  const awaitingCurrentUser = (document: Document) =>
    document.signers.some(
      (signer) =>
        !signer.signed &&
        (signer.id === currentUser?.id ||
          signer.fullName.toLocaleLowerCase() ===
            currentUser?.fullName.toLocaleLowerCase()),
    );

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      <StubNotice />
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted">Dashboard</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Member dashboard
        </h1>
        <p className="text-sm leading-6 text-muted">
          Keep track of documents that need your attention.
        </p>
      </div>

      <Card className="space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold">Awaiting your signature</h2>
          <p className="text-sm text-muted">
            Documents where you are an unsigned signer.
          </p>
        </div>
        {awaitingQuery.isPending ? (
          <LoadingState label="Loading documents awaiting your signature" />
        ) : awaitingQuery.isError ? (
          <ErrorState message={awaitingQuery.error.message} />
        ) : (
          <DocumentsTable
            documents={awaitingQuery.data.documents.filter(awaitingCurrentUser)}
            caption="Documents awaiting your signature"
            emptyTitle="Nothing is awaiting your signature"
            renderAction={(document) => (
              <Can permission="documents:sign">
                <Button
                  type="button"
                  onClick={() => onSignDocument(document.id)}
                >
                  Sign
                </Button>
              </Can>
            )}
          />
        )}
      </Card>

      <Card className="space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="text-xl font-semibold">Recently signed by you</h2>
          <p className="text-sm text-muted">
            Documents you have signed recently.
          </p>
        </div>
        {signedQuery.isPending ? (
          <LoadingState label="Loading documents you signed" />
        ) : signedQuery.isError ? (
          <ErrorState message={signedQuery.error.message} />
        ) : (
          <DocumentsTable
            documents={signedQuery.data.documents.filter(signedByCurrentUser)}
            caption="Recently signed documents"
            emptyTitle="No recently signed documents"
          />
        )}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statsQuery.isPending ? (
          <>
            <LoadingState label="Loading document statistics" />
            <LoadingState label="Loading document statistics" />
            <LoadingState label="Loading document statistics" />
          </>
        ) : statsQuery.isError ? (
          <div className="sm:col-span-2 xl:col-span-3">
            <ErrorState message={statsQuery.error.message} />
          </div>
        ) : (
          <>
            <StatCard label="Pending" number={statsQuery.data.pending} icon={Clock3} />
            <StatCard label="Signed" number={statsQuery.data.signed} icon={FileSignature} />
            <StatCard label="Completed" number={statsQuery.data.completed} icon={CircleCheck} />
          </>
        )}
      </div>
    </section>
  );
}
