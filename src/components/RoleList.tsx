import { Link } from "react-router-dom";
import Icon from "./Icon";
import { ROLE_LOCATION, type Role } from "../data/careers";

// Open roles as rows, each linking to its own page (/careers/<slug>). Used on Careers and under each role.
const RoleList = ({ roles }: { roles: Role[] }) => (
  <ul className="border-t border-rule">
    {roles.map((role) => (
      <li key={role.slug} className="border-b border-rule">
        <Link to={`/careers/${role.slug}`} className="group grid grid-cols-[1fr_auto] items-start gap-4 py-6">
          <span className="min-w-0">
            <span className="block text-lg font-display font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
              {role.title}
            </span>
            {/* Each fact stays whole, so a narrow screen wraps between facts, never inside one */}
            <span className="annun mt-1.5 flex flex-wrap gap-x-1">
              {[role.team, role.type, ROLE_LOCATION].map((fact, i, all) => (
                <span key={fact} className="whitespace-nowrap">
                  {fact}
                  {i < all.length - 1 && (
                    <>
                      <span aria-hidden="true" className="ml-1">·</span>
                      <span className="sr-only">, </span>
                    </>
                  )}
                </span>
              ))}
            </span>
            <span className="block mt-3 text-body leading-relaxed">{role.summary}</span>
          </span>
          <span aria-hidden="true" className="mt-0.5 inline-flex w-8 h-8 items-center justify-center rounded-full border border-rule text-muted group-hover:text-ink group-hover:border-field transition-colors">
            <Icon name="arrowRight" className="w-4 h-4" />
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export default RoleList;
