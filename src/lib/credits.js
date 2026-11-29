export function companiesWithEntries(companies) {
  return companies.filter((c) => c.entries && c.entries.length > 0);
}

export function flattenCredits(companies) {
  return companiesWithEntries(companies).flatMap((c) =>
    c.entries.map((e) => ({
      company: c.key,
      companyName: c.name,
      title: e.title,
      org: e.org,
      years: e.years,
      ...(e.blurb ? { blurb: e.blurb } : {}),
    })),
  );
}

// entries[0] is the title role itself; the latest work item is the next one.
export function latestItem(company) {
  return company.entries[1];
}
