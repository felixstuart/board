"use client";
import { useState, useEffect } from "react";

export default function NotAuthenticated() {
  const [currentUrl, setCurrentUrl] = useState("");
  const [orgId, setOrgId] = useState("");
  const [orgName, setOrgName] = useState("");
  const [loading, setLoading] = useState(true);

  const [dynamicStyles, setDynamicStyles] = useState({
    background: "bg-indigo-500",
    text: "text-indigo-500",
  });

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  useEffect(() => {
    if (!currentUrl) return;

    const tenant = currentUrl.split(".")[0].split("//")[1]; // Calculate tenant based on currentUrl

    fetch(`/api/organization/${tenant}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch organization data");
        return res.json();
      })
      .then((data) => {
        setOrgId(data.id);
        setOrgName(data.org_name);
        setDynamicStyles(data.dynamicStyles);
      })
      .catch((err) => {
        console.error("Error fetching organization data:", err);
      })
      .finally(() => {
        setLoading(false); // Stop the loading state once the fetch completes
      });
  }, [currentUrl]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center border-2 rounded-md shadow-lg bg-white dark:text-white dark:bg-slate-700 p-8">
          <h1 className="text-2xl font-bold">Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center border-2 rounded-md shadow-lg bg-white dark:text-white dark:bg-slate-700 p-8">
        <h1 className={`${dynamicStyles.text} text-2xl font-bold`}>
          {orgName}
        </h1>
        <h2 className="text-2xl font-semibold">Not Authenticated</h2>
        <p className="text-sm text-muted-foreground">
          You need to be authenticated to view this page.
        </p>
        <a href={`/auth/login?organization=${orgId}`}>
          Login
        </a>
      </div>
    </div>
  );
}
