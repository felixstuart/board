"use client";
import * as Form from "@radix-ui/react-form";
import { useState, useContext, useEffect } from "react";
import { DynamicStyleContext } from "@/app/dynamicstylecontext";
import type { DynamicStyle } from "@/dynamicstyleservice";
import { useDebounce } from "use-debounce";
import { createClub } from "./actions/create_club";
import { ProfileContext } from "@/app/profilecontext";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  // dynamic styles
  const dynamicStyles = useContext(DynamicStyleContext) as DynamicStyle;
  const profile = useContext(ProfileContext);

  const [clubName, setClubName] = useState("");
  const [slug, setSlug] = useState(
    clubName
      .toLowerCase()
      .replace(/\s/g, "-")
      .replace(/[^a-zA-Z0-9-]/g, "")
  );
  const [debouncedClubName] = useDebounce(clubName, 300);
  const [debouncedSlug] = useDebounce(slug, 300);

  const [errors, setErrors] = useState({
    clubName: false,
    slug: false,
  });

  useEffect(() => {
    const checkClubName = async () => {
      if (debouncedClubName === "") return;
      const res = await fetch("/api/clubs/istaken/name/" + debouncedClubName);
      const data = await res.json();
      if (data.taken) {
        setErrors({ ...errors, clubName: true });
      } else {
        setErrors({ ...errors, clubName: false });
      }
    };
    checkClubName();
  }, [debouncedClubName]);

  useEffect(() => {
    const checkClubSlug = async () => {
      if (debouncedSlug === "") return;
      const res = await fetch("/api/clubs/istaken/slug/" + debouncedSlug);
      const data = await res.json();
      if (data.taken) {
        setErrors({ ...errors, slug: true });
      } else {
        setErrors({ ...errors, slug: false });
      }
    };
    checkClubSlug();
  }, [debouncedSlug]);

  const handleChange = (e: { target: { value: string } }) => {
    const newClubName = e.target.value.trimEnd();
    setClubName(newClubName);
    setSlug(newClubName.toLowerCase().replace(/\s/g, "-").trimEnd());
  };

  useEffect(() => {
    // suggest a new slug name if the current one is taken - append 4 random characters
    if (errors.slug) {
      setSlug(slug + "-" + Math.random().toString(36).substring(2, 6));
    }
  }, [errors.slug, ]);

  const createClubWithOptions = createClub.bind(
    null,
    profile!.cognitoId,
    debouncedClubName,
    debouncedSlug
  );

  return (
    <div className="items-center content-center place-content-center">
      <Form.Root
        className="items-center space-y-2"
        action={() => {
          createClubWithOptions().then((res) => {
            router.push(res);
          });
        }}
      >
        <Form.Field
          name="club"
          serverInvalid={errors.clubName}
          className="flex"
        >
          <Form.Message match="valueMissing">Name Your Club</Form.Message>
          <Form.Control asChild>
            <input
              id="clubname"
              type="text"
              placeholder="Club Name"
              className="border rounded-full px-2"
              onChange={handleChange}
            />
          </Form.Control>
          <div className="w-6 h-6 flex items-center justify-center">
            {clubName !== "" &&
              (!errors.clubName ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-green-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-red-500"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ))}
          </div>
        </Form.Field>
        <Form.Field name="slug">
          <Form.Message match="valueMissing">Slug</Form.Message>
          <Form.Control asChild>
            <input
              id="slug"
              type="text"
              placeholder="Slug"
              className={
                "px-2" + (errors.slug ? " text-red-500" : " text-green-500")
              }
              value={"/" + slug}
              readOnly
            />
          </Form.Control>
        </Form.Field>
        <Form.FormSubmit asChild>
          <button>Create</button>
        </Form.FormSubmit>
      </Form.Root>
    </div>
  );
}
