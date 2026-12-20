
import React, {
  useEffect,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  Search,
  X,
} from "lucide-react";

import {
  useNavigate,
  useSearchParams,
  Link,
} from "react-router-dom";

import { LJKAContext } from "../context/LJKAContext";
import { useLanguage } from "../context/LanguageContext";

import locationData from "../data/india/locationData.json";
import { upper } from "../utils/displayText";

// ==========================================
// ENGLISH & HINDI CONTENT
// ==========================================

const pageContent = {
  en: {
    back: "Sahyog",
    heading: "Late Members Sahyog",
    description:
      "Active Sahyog cases and verified support information",

    searchPlaceholder:
      "Search by name, Member ID, phone, email or Sahyog ID...",

    search: "Search",
    clearSearch: "Clear search",
    filters: "Filters",
    filterApplied: "filter applied",
    filtersApplied: "filters applied",
    clearSearchFilters: "Clear search & filters",
    clearAllFilters: "Clear all filters",

    state: "State",
    district: "District",
    tehsil: "Tehsil",

    allStates: "All States",
    allDistricts: "All Districts",
    allTehsils: "All Tehsils",

    selectStateFirst: "Select State First",
    selectDistrictFirst: "Select District First",

    serialNumber: "S. No.",
    memberId: "Member ID",
    lateMember: "Late Member",
    deathDate: "Death Date",
    deathReason: "Death Reason",
    donors: "Donors",
    viewDonors: "View donors",

    errorTitle: "Unable to load Sahyog cases",
    errorMessage:
      "Unable to load Sahyog cases. Please try again.",
    fetchError: "Unable to fetch Sahyog cases",
    retry: "Retry",

    noCases: "No Sahyog cases found",
    noCasesDescription:
      "Try changing your search or filters.",

    showing: "Showing",
    to: "to",
    of: "of",
    cases: "cases",

    firstPage: "First page",
    previousPage: "Previous page",
    nextPage: "Next page",
    lastPage: "Last page",

    loading: "Loading Sahyog cases",
    loadingDescription:
      "Bringing the latest Sahyog cases into view",
  },

  hi: {
    back: "सहयोग",
    heading: "दिवंगत सदस्य सहयोग",
    description:
      "सक्रिय सहयोग मामलों एवं सत्यापित सहायता की जानकारी",

    searchPlaceholder:
      "नाम, सदस्य आईडी, फोन, ईमेल या सहयोग आईडी से खोजें...",

    search: "खोजें",
    clearSearch: "खोज साफ करें",
    filters: "फ़िल्टर",
    filterApplied: "फ़िल्टर लागू",
    filtersApplied: "फ़िल्टर लागू",
    clearSearchFilters: "खोज एवं फ़िल्टर साफ करें",
    clearAllFilters: "सभी फ़िल्टर साफ करें",

    state: "राज्य",
    district: "जिला",
    tehsil: "तहसील",

    allStates: "सभी राज्य",
    allDistricts: "सभी जिले",
    allTehsils: "सभी तहसीलें",

    selectStateFirst: "पहले राज्य चुनें",
    selectDistrictFirst: "पहले जिला चुनें",

    serialNumber: "क्र. सं.",
    memberId: "सदस्य आईडी",
    lateMember: "दिवंगत सदस्य",
    deathDate: "निधन की तिथि",
    deathReason: "निधन का कारण",
    donors: "दानदाता",
    viewDonors: "दानदाता देखें",

    errorTitle: "सहयोग मामले लोड नहीं हो सके",
    errorMessage:
      "सहयोग मामले लोड नहीं हो सके। कृपया पुनः प्रयास करें।",
    fetchError:
      "सहयोग मामले प्राप्त नहीं हो सके।",
    retry: "पुनः प्रयास करें",

    noCases: "कोई सहयोग मामला नहीं मिला",
    noCasesDescription:
      "अपनी खोज या फ़िल्टर बदलकर पुनः प्रयास करें।",

    showing: "दिखाए जा रहे हैं",
    to: "से",
    of: "कुल",
    cases: "मामले",

    firstPage: "पहला पृष्ठ",
    previousPage: "पिछला पृष्ठ",
    nextPage: "अगला पृष्ठ",
    lastPage: "अंतिम पृष्ठ",

    loading: "सहयोग मामले लोड हो रहे हैं",
    loadingDescription:
      "नवीनतम सहयोग मामलों की जानकारी प्राप्त की जा रही है",
  },
};

// ==========================================
// RESPONSE CACHE
// ==========================================

// Cache remains available for the lifetime
// of the current browser tab.

const sahyogResponseCache = new Map();

const SahyogLateMembers = () => {
  const { backendUrl } = useContext(LJKAContext);
  const { language } = useLanguage();

  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const t = pageContent[language] || pageContent.hi;

  // ==========================================
  // STATE
  // ==========================================

  const [cases, setCases] = useState([]);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 50,
    totalCases: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [search, setSearch] = useState(
    params.get("search") || ""
  );

  const [searchInput, setSearchInput] = useState(
    params.get("search") || ""
  );

  const [filters, setFilters] = useState({
    state: params.get("state") || "",
    district: params.get("district") || "",
    tehsil: params.get("tehsil") || "",
  });

  const [showFilters, setShowFilters] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestIdRef = useRef(0);

  const page = Number(params.get("page") || 1);
  const limit = 50;

  // ==========================================
  // QUERY KEY
  // ==========================================

  const queryKey = useMemo(
    () =>
      JSON.stringify({
        page,
        search,
        filters,
      }),
    [page, search, filters]
  );

  // ==========================================
  // LOCATION OPTIONS
  // ==========================================

  const stateOptions = useMemo(() => {
    return [...locationData.states].sort((a, b) =>
      a.name.localeCompare(b.name, undefined, {
        sensitivity: "base",
      })
    );
  }, []);

  const selectedState = useMemo(() => {
    return stateOptions.find(
      (state) =>
        String(state.code) === String(filters.state)
    );
  }, [stateOptions, filters.state]);

  const districtOptions = useMemo(() => {
    return [...(selectedState?.districts || [])].sort(
      (a, b) =>
        a.name.localeCompare(b.name, undefined, {
          sensitivity: "base",
        })
    );
  }, [selectedState]);

  const selectedDistrict = useMemo(() => {
    return districtOptions.find(
      (district) =>
        String(district.code) ===
        String(filters.district)
    );
  }, [districtOptions, filters.district]);

  const tehsilOptions = useMemo(() => {
    return [...(selectedDistrict?.tehsils || [])].sort(
      (a, b) =>
        a.name.localeCompare(b.name, undefined, {
          sensitivity: "base",
        })
    );
  }, [selectedDistrict]);

  // ==========================================
  // FETCH SAHYOG CASES
  // ==========================================

  const fetchCases = async (signal) => {
    const requestId = ++requestIdRef.current;

    const cached = sahyogResponseCache.get(queryKey);

    const hasCachedResponse = Boolean(cached);

    if (hasCachedResponse) {
      setCases(cached.data);
      setPagination(cached.pagination);
      setError("");
      setLoading(false);
    }

    try {
      setLoading(!hasCachedResponse);
      setError("");

      const query = new URLSearchParams();

      query.append("page", String(page));
      query.append("limit", String(limit));

      if (search.trim()) {
        query.append("search", search.trim());
      }

      Object.entries(filters).forEach(([key, value]) => {
        if (
          typeof value === "string" &&
          value.trim()
        ) {
          query.append(key, value.trim());
        }
      });

      query.append("_", String(Date.now()));

      const response = await fetch(
        `${backendUrl}/api/public/sahyog?${query.toString()}`,
        {
          signal,
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.message || "FETCH_SAHYOG_ERROR"
        );
      }

      const nextCases =
        result?.cases ||
        result?.data ||
        [];

      const sourcePagination =
        result?.pagination || {};

      const totalCases =
        sourcePagination.totalCases ??
        sourcePagination.total ??
        sourcePagination.count ??
        nextCases.length;

      const totalPages =
        sourcePagination.totalPages ??
        sourcePagination.pages ??
        Math.ceil(totalCases / limit);

      const nextPagination = {
        currentPage:
          sourcePagination.currentPage ??
          sourcePagination.page ??
          page,

        perPage:
          sourcePagination.perPage ??
          sourcePagination.limit ??
          limit,

        totalCases,
        totalPages,

        hasNextPage:
          sourcePagination.hasNextPage ??
          page < totalPages,

        hasPreviousPage:
          sourcePagination.hasPreviousPage ??
          page > 1,
      };

      if (
        signal?.aborted ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      setCases(nextCases);
      setPagination(nextPagination);

      sahyogResponseCache.set(queryKey, {
        createdAt: Date.now(),
        data: nextCases,
        pagination: nextPagination,
      });
    } catch (err) {
      if (
        err.name === "AbortError" ||
        requestId !== requestIdRef.current
      ) {
        return;
      }

      console.error(
        "FETCH SAHYOG CASES ERROR:",
        err
      );

      if (!hasCachedResponse) {
        setCases([]);

        setError(
          err.message || "FETCH_SAHYOG_ERROR"
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  };

  // ==========================================
  // FETCH WHEN PAGE / SEARCH / FILTER CHANGES
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    fetchCases(controller.signal);

    return () => controller.abort();
  }, [
    backendUrl,
    page,
    search,
    filters,
    queryKey,
  ]);

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (event) => {
    event.preventDefault();

    const normalizedSearch = searchInput.trim();

    setPageInUrl(
      1,
      normalizedSearch,
      filters
    );
  };

  const setPageInUrl = (
    nextPage,
    nextSearch = search,
    nextFilters = filters
  ) => {
    const normalizedSearch = String(
      nextSearch || ""
    ).trim();

    setSearch(normalizedSearch);

    const nextParams = new URLSearchParams();

    nextParams.set("page", String(nextPage));

    if (normalizedSearch) {
      nextParams.set("search", normalizedSearch);
    }

    Object.entries(nextFilters).forEach(([key, value]) => {
      if (
        typeof value === "string" &&
        value.trim()
      ) {
        nextParams.set(key, value.trim());
      }
    });

    setParams(nextParams);
  };

  // ==========================================
  // CLEAR SEARCH
  // ==========================================

  const clearSearch = () => {
    setSearchInput("");

    setPageInUrl(
      1,
      "",
      filters
    );
  };

  // ==========================================
  // FILTER CHANGE
  // ==========================================

  const handleFilterChange = (field, value) => {
    const next = {
      ...filters,
      [field]: value,
    };

    if (field === "state") {
      next.district = "";
      next.tehsil = "";
    }

    if (field === "district") {
      next.tehsil = "";
    }

    setFilters(next);

    setPageInUrl(
      1,
      search,
      next
    );
  };

  // ==========================================
  // CLEAR ALL FILTERS
  // ==========================================

  const clearFilters = () => {
    const nextFilters = {
      state: "",
      district: "",
      tehsil: "",
    };

    setFilters(nextFilters);

    setPageInUrl(
      1,
      search,
      nextFilters
    );
  };

  // ==========================================
  // CLEAR EVERYTHING
  // ==========================================

  const clearAll = () => {
    const nextFilters = {
      state: "",
      district: "",
      tehsil: "",
    };

    setSearchInput("");
    setFilters(nextFilters);

    setPageInUrl(
      1,
      "",
      nextFilters
    );
  };

  // ==========================================
  // ACTIVE FILTER COUNT
  // ==========================================

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter(
      (value) =>
        typeof value === "string" &&
        value.trim() !== ""
    ).length;
  }, [filters]);

  const hasSearch = search.trim() !== "";

  const hasActiveSearchOrFilters =
    hasSearch || activeFilterCount > 0;

  // ==========================================
  // PAGINATION NUMBERS
  // ==========================================

  const pageNumbers = useMemo(() => {
    const totalPages = pagination.totalPages;

    if (!totalPages) {
      return [];
    }

    const currentPage = pagination.currentPage;

    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 4) {
      return [
        1,
        2,
        3,
        4,
        5,
        "...",
        totalPages,
      ];
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }, [pagination]);

  // ==========================================
  // BILINGUAL DATE FORMAT
  // ==========================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return new Intl.DateTimeFormat(
      language === "hi" ? "hi-IN" : "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }
    ).format(parsedDate);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="min-h-screen bg-gray-50">

      <style>{`
        @keyframes loading-slide {
          0% {
            transform: translateX(-105%);
          }

          50% {
            transform: translateX(105%);
          }

          100% {
            transform: translateX(210%);
          }
        }
      `}</style>

      <section className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="mb-6">

          <div className="flex flex-col gap-4">

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <div className="mb-2">

                  <Link
                    to="/sahyog-list"
                    className="text-sm font-medium text-[var(--ljka-primary)] hover:underline"
                  >
                    ← {t.back}
                  </Link>

                </div>

                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {t.heading}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  {t.description}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =====================================
            SEARCH + FILTER BAR
        ===================================== */}

        {!loading && (
          <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

            <div className="flex flex-col gap-3 lg:flex-row">

              {/* Search */}

              <form
                onSubmit={handleSearch}
                className="flex min-w-0 flex-1"
              >

                <div className="relative flex-1">

                  <Search
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={searchInput}
                    onChange={(event) =>
                      setSearchInput(event.target.value)
                    }
                    placeholder={t.searchPlaceholder}
                    aria-label={t.search}
                    className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-10 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                  />

                  {searchInput && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                      aria-label={t.clearSearch}
                    >
                      <X size={17} />
                    </button>
                  )}

                </div>

                <button
                  type="submit"
                  className="ml-2 h-11 rounded-lg bg-gray-900 px-5 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  {t.search}
                </button>

              </form>

              {/* Filter Button */}

              <button
                type="button"
                onClick={() =>
                  setShowFilters((previous) => !previous)
                }
                aria-expanded={showFilters}
                className={`flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition ${
                  showFilters || activeFilterCount > 0
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >

                <Filter size={17} />

                {t.filters}

                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-semibold text-gray-900">
                    {activeFilterCount}
                  </span>
                )}

              </button>

            </div>

            {/* =====================================
                ACTIVE SEARCH / FILTER SUMMARY
            ===================================== */}

            {hasActiveSearchOrFilters && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

                <div className="text-xs text-gray-500">

                  {hasSearch && (
                    <span>
                      {t.search}:{" "}
                      <span className="font-semibold text-gray-800">
                        {search}
                      </span>
                    </span>
                  )}

                  {hasSearch && activeFilterCount > 0 && (
                    <span className="mx-2">
                      •
                    </span>
                  )}

                  {activeFilterCount > 0 && (
                    <span>
                      {activeFilterCount}{" "}
                      {activeFilterCount > 1
                        ? t.filtersApplied
                        : t.filterApplied}
                    </span>
                  )}

                </div>

                <button
                  type="button"
                  onClick={clearAll}
                  className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
                >
                  {t.clearSearchFilters}
                </button>

              </div>
            )}

            {/* =====================================
                FILTER PANEL
            ===================================== */}

            {showFilters && (
              <div className="mt-4 border-t border-gray-100 pt-4">

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                  {/* State */}

                  <div>

                    <label
                      htmlFor="sahyog-state"
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      {t.state}
                    </label>

                    <select
                      id="sahyog-state"
                      value={filters.state}
                      onChange={(event) =>
                        handleFilterChange(
                          "state",
                          event.target.value
                        )
                      }
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900"
                    >

                      <option value="">
                        {t.allStates}
                      </option>

                      {stateOptions.map((state) => (
                        <option
                          key={state.code}
                          value={state.code}
                        >
                          {state.name}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* District */}

                  <div>

                    <label
                      htmlFor="sahyog-district"
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      {t.district}
                    </label>

                    <select
                      id="sahyog-district"
                      value={filters.district}
                      onChange={(event) =>
                        handleFilterChange(
                          "district",
                          event.target.value
                        )
                      }
                      disabled={!filters.state}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                    >

                      <option value="">
                        {filters.state
                          ? t.allDistricts
                          : t.selectStateFirst}
                      </option>

                      {districtOptions.map((district) => (
                        <option
                          key={district.code}
                          value={district.code}
                        >
                          {district.name}
                        </option>
                      ))}

                    </select>

                  </div>

                  {/* Tehsil */}

                  <div>

                    <label
                      htmlFor="sahyog-tehsil"
                      className="mb-1.5 block text-xs font-medium text-gray-600"
                    >
                      {t.tehsil}
                    </label>

                    <select
                      id="sahyog-tehsil"
                      value={filters.tehsil}
                      onChange={(event) =>
                        handleFilterChange(
                          "tehsil",
                          event.target.value
                        )
                      }
                      disabled={!filters.district}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
                    >

                      <option value="">
                        {filters.district
                          ? t.allTehsils
                          : t.selectDistrictFirst}
                      </option>

                      {tehsilOptions.map((tehsil) => (
                        <option
                          key={tehsil.code}
                          value={tehsil.code}
                        >
                          {tehsil.name}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

                {/* Filter Actions */}

                {activeFilterCount > 0 && (
                  <div className="mt-4 flex justify-end">

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
                    >
                      {t.clearAllFilters}
                    </button>

                  </div>
                )}

              </div>
            )}

          </div>
        )}

        {/* =====================================
            ERROR
        ===================================== */}

        {!loading && error && (
          <div className="fixed inset-x-0 bottom-0 top-[108px] z-[90] flex items-center justify-center bg-gray-50/95 px-6 backdrop-blur-sm sm:top-[112px]">

            <div className="w-full max-w-sm text-center">

              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-50 text-xl font-bold text-red-600">
                !
              </div>

              <h3 className="text-base font-semibold text-gray-900">
                {t.errorTitle}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {error === "FETCH_SAHYOG_ERROR"
                  ? t.fetchError
                  : error === "Failed to fetch"
                  ? t.errorMessage
                  : error}
              </p>

              <button
                type="button"
                onClick={() => {
                  sahyogResponseCache.clear();
                  fetchCases();
                }}
                className="mt-4 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
              >
                {t.retry}
              </button>

            </div>

          </div>
        )}

        {/* =====================================
            TABLE
        ===================================== */}

        <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1350px] border-collapse text-left">

              <thead>

                <tr className="border-b border-gray-200 bg-gray-50">

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.serialNumber}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.memberId}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.lateMember}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.district}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.tehsil}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.deathDate}
                  </th>

                  <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.deathReason}
                  </th>

                  <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
                    {t.donors}
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {/* Data */}

                {!loading &&
                  cases.map((item, index) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-gray-50"
                    >

                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                        {(pagination.currentPage - 1) *
                          pagination.perPage +
                          index +
                          1}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-900">
                        {item.member?.memberId || "-"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">

                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/sahyog-list/${item._id}`
                            )
                          }
                          className="font-semibold text-gray-900 hover:text-[var(--ljka-primary)] hover:underline"
                        >
                          {upper(item.member?.fullName, "-")}
                        </button>

                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                        {item.member?.district || "-"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                        {item.member?.tehsil || "-"}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
                        {formatDate(item.dateOfDeath)}
                      </td>

                      <td className="max-w-[320px] px-4 py-4 text-sm text-gray-600">

                        <span
                          className="block max-w-[300px] truncate"
                          title={item.causeOfDeath || ""}
                        >
                          {item.causeOfDeath || "—"}
                        </span>

                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-sm">

                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/sahyog-list/donations?sahyogId=${item._id}`
                            )
                          }
                          className="inline-flex items-center rounded-lg border border-[var(--ljka-primary)]/20 bg-[var(--ljka-primary-bg)] px-3 py-2 font-semibold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-primary)] hover:text-white"
                        >
                          {item.donationSummary?.count || 0}
                          {" · "}
                          {t.viewDonors}
                        </button>

                      </td>

                    </tr>
                  ))}

                {/* Empty State */}

                {!loading &&
                  cases.length === 0 &&
                  !error && (
                    <tr>

                      <td
                        colSpan="8"
                        className="px-6 py-16 text-center"
                      >

                        <div className="mx-auto max-w-sm">

                          <div className="mb-3 text-3xl">
                            🔎
                          </div>

                          <h3 className="text-base font-semibold text-gray-900">
                            {t.noCases}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500">
                            {t.noCasesDescription}
                          </p>

                          {hasActiveSearchOrFilters && (
                            <button
                              type="button"
                              onClick={clearAll}
                              className="mt-4 text-sm font-semibold text-gray-900 underline"
                            >
                              {t.clearSearchFilters}
                            </button>
                          )}

                        </div>

                      </td>

                    </tr>
                  )}

              </tbody>

            </table>

          </div>

          {/* =====================================
              PAGINATION
          ===================================== */}

          {!loading &&
            pagination.totalPages > 0 && (
              <div className="flex flex-col gap-4 border-t border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-sm text-gray-500">

                  {t.showing}{" "}

                  <span className="font-medium text-gray-900">
                    {cases.length
                      ? (pagination.currentPage - 1) *
                        pagination.perPage +
                        1
                      : 0}
                  </span>

                  {" "}{t.to}{" "}

                  <span className="font-medium text-gray-900">
                    {Math.min(
                      pagination.currentPage *
                        pagination.perPage,
                      pagination.totalCases
                    )}
                  </span>

                  {" "}{t.of}{" "}

                  <span className="font-medium text-gray-900">
                    {pagination.totalCases}
                  </span>

                  {" "}{t.cases}

                </p>

                <div className="flex flex-wrap items-center gap-1">

                  {/* First */}

                  <button
                    type="button"
                    disabled={!pagination.hasPreviousPage}
                    onClick={() =>
                      setPageInUrl(1, search, filters)
                    }
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                    aria-label={t.firstPage}
                  >
                    <ChevronsLeft size={17} />
                  </button>

                  {/* Previous */}

                  <button
                    type="button"
                    disabled={!pagination.hasPreviousPage}
                    onClick={() =>
                      setPageInUrl(
                        Math.max(
                          pagination.currentPage - 1,
                          1
                        ),
                        search,
                        filters
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label={t.previousPage}
                  >
                    <ChevronLeft size={17} />
                  </button>

                  {/* Page Numbers */}

                  {pageNumbers.map((pageNumber, index) =>
                    pageNumber === "..." ? (
                      <span
                        key={`ellipsis-${index}`}
                        className="flex h-9 w-9 items-center justify-center text-sm text-gray-400"
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() =>
                          setPageInUrl(
                            pageNumber,
                            search,
                            filters
                          )
                        }
                        className={`h-9 min-w-9 rounded-lg px-2 text-sm font-medium transition ${
                          pageNumber === pagination.currentPage
                            ? "bg-gray-900 text-white"
                            : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    )
                  )}

                  {/* Next */}

                  <button
                    type="button"
                    disabled={!pagination.hasNextPage}
                    onClick={() =>
                      setPageInUrl(
                        Math.min(
                          pagination.currentPage + 1,
                          pagination.totalPages
                        ),
                        search,
                        filters
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label={t.nextPage}
                  >
                    <ChevronRight size={17} />
                  </button>

                  {/* Last */}

                  <button
                    type="button"
                    disabled={!pagination.hasNextPage}
                    onClick={() =>
                      setPageInUrl(
                        pagination.totalPages,
                        search,
                        filters
                      )
                    }
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
                    aria-label={t.lastPage}
                  >
                    <ChevronsRight size={17} />
                  </button>

                </div>

              </div>
            )}

        </div>

      </section>

      {/* =====================================
          FIXED LOADING STATE
      ===================================== */}

      {loading && (
        <div
          className="fixed inset-x-0 bottom-0 top-[108px] z-[90] flex items-center justify-center bg-white/95 px-6 backdrop-blur-[2px] sm:top-[112px]"
          aria-live="polite"
          aria-label={t.loading}
        >

          <div className="flex w-full max-w-sm flex-col items-center px-6 text-center">

            <div className="relative flex h-20 w-20 items-center justify-center">

              <span className="absolute inset-0 animate-ping rounded-full border border-[var(--ljka-gold)]/30" />

              <span className="absolute inset-2 animate-spin rounded-full border-2 border-[var(--ljka-primary)]/15 border-t-[var(--ljka-gold)]" />

              <img
                src="/img/Lakhdatar_Logo.png"
                alt="LJKA"
                className="h-11 w-11 animate-pulse object-contain"
              />

            </div>

            <p className="mt-5 text-sm font-semibold text-[var(--ljka-primary)]">

              {t.loading}

              <span className="inline-flex w-8 justify-start text-left">

                <span className="animate-bounce [animation-delay:0ms]">
                  .
                </span>

                <span className="animate-bounce [animation-delay:150ms]">
                  .
                </span>

                <span className="animate-bounce [animation-delay:300ms]">
                  .
                </span>

              </span>

            </p>

            <div className="mt-3 h-1 w-48 max-w-full overflow-hidden rounded-full bg-[var(--ljka-primary-bg)]">

              <div className="h-full w-1/2 animate-[loading-slide_1.4s_ease-in-out_infinite] rounded-full bg-[var(--ljka-gold)]" />

            </div>

            <p className="mt-3 text-xs text-gray-500">
              {t.loadingDescription}
            </p>

          </div>

        </div>
      )}

    </main>
  );
};

export default SahyogLateMembers;



// import React, {
//   useEffect,
//   useContext,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import {
//   ChevronLeft,
//   ChevronRight,
//   ChevronsLeft,
//   ChevronsRight,
//   Filter,
//   Search,
//   X,
// } from "lucide-react";

// import { useNavigate, useSearchParams, Link } from "react-router-dom";

// import { LJKAContext } from "../context/LJKAContext";
// import locationData from "../data/india/locationData.json";
// import { upper } from "../utils/displayText";

// // Kept only for the lifetime of this open tab. Cached content renders at once
// // on a route revisit, then every request below revalidates it from the API.
// const sahyogResponseCache = new Map();

// const SahyogLateMembers = () => {
//   const { backendUrl } = useContext(LJKAContext);
//   const navigate = useNavigate();
//   const [params, setParams] = useSearchParams();

//   // ==========================================
//   // STATE
//   // ==========================================

//   const [cases, setCases] = useState([]);

//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     perPage: 50,
//     totalCases: 0,
//     totalPages: 0,
//     hasNextPage: false,
//     hasPreviousPage: false,
//   });

//   const [search, setSearch] = useState(
//     params.get("search") || ""
//   );

//   const [searchInput, setSearchInput] = useState(
//     params.get("search") || ""
//   );

//   const [filters, setFilters] = useState({
//     state: params.get("state") || "",
//     district: params.get("district") || "",
//     tehsil: params.get("tehsil") || "",
//   });

//   const [showFilters, setShowFilters] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const requestIdRef = useRef(0);

//   const page = Number(params.get("page") || 1);
//   const limit = 50;

//   // ==========================================
//   // QUERY KEY
//   // ==========================================

//   const queryKey = useMemo(
//     () =>
//       JSON.stringify({
//         page,
//         search,
//         filters,
//       }),
//     [page, search, filters]
//   );

//   // ==========================================
//   // LOCATION OPTIONS
//   // Same structure as UserList
//   // ==========================================

//   const stateOptions = useMemo(() => {
//     return [...locationData.states].sort((a, b) =>
//       a.name.localeCompare(b.name, undefined, {
//         sensitivity: "base",
//       })
//     );
//   }, []);

//   const selectedState = useMemo(() => {
//     return stateOptions.find(
//       (state) =>
//         String(state.code) === String(filters.state)
//     );
//   }, [stateOptions, filters.state]);

//   const districtOptions = useMemo(() => {
//     return [...(selectedState?.districts || [])].sort(
//       (a, b) =>
//         a.name.localeCompare(b.name, undefined, {
//           sensitivity: "base",
//         })
//     );
//   }, [selectedState]);

//   const selectedDistrict = useMemo(() => {
//     return districtOptions.find(
//       (district) =>
//         String(district.code) ===
//         String(filters.district)
//     );
//   }, [districtOptions, filters.district]);

//   const tehsilOptions = useMemo(() => {
//     return [...(selectedDistrict?.tehsils || [])].sort(
//       (a, b) =>
//         a.name.localeCompare(b.name, undefined, {
//           sensitivity: "base",
//         })
//     );
//   }, [selectedDistrict]);

//   // ==========================================
//   // FETCH SAHYOG CASES
//   // ==========================================

//   const fetchCases = async (signal) => {
//     const requestId = ++requestIdRef.current;

//     const cached = sahyogResponseCache.get(queryKey);

//     const hasCachedResponse = Boolean(cached);

//     if (hasCachedResponse) {
//       setCases(cached.data);
//       setPagination(cached.pagination);
//       setError("");
//       setLoading(false);
//     }

//     try {
//       setLoading(!hasCachedResponse);
//       setError("");

//       const query = new URLSearchParams();

//       query.append("page", String(page));
//       query.append("limit", String(limit));

//       if (search.trim()) {
//         query.append("search", search.trim());
//       }

//       Object.entries(filters).forEach(([key, value]) => {
//         if (
//           typeof value === "string" &&
//           value.trim()
//         ) {
//           query.append(key, value.trim());
//         }
//       });

//       // Ensure a manual browser refresh cannot be satisfied by an intermediary
//       // cache with an older public case list.
//       query.append("_", String(Date.now()));

//       const response = await fetch(
//         `${backendUrl}/api/public/sahyog?${query.toString()}`,
//         {
//           signal,
//           cache: "no-store",
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result?.message ||
//           "Unable to fetch Sahyog cases"
//         );
//       }

//       const nextCases =
//         result?.cases ||
//         result?.data ||
//         [];

//       const sourcePagination =
//         result?.pagination || {};

//       const totalCases =
//         sourcePagination.totalCases ??
//         sourcePagination.total ??
//         sourcePagination.count ??
//         nextCases.length;

//       const totalPages =
//         sourcePagination.totalPages ??
//         sourcePagination.pages ??
//         Math.ceil(totalCases / limit);

//       const nextPagination = {
//         currentPage:
//           sourcePagination.currentPage ??
//           sourcePagination.page ??
//           page,

//         perPage:
//           sourcePagination.perPage ??
//           sourcePagination.limit ??
//           limit,

//         totalCases,
//         totalPages,

//         hasNextPage:
//           sourcePagination.hasNextPage ??
//           page < totalPages,

//         hasPreviousPage:
//           sourcePagination.hasPreviousPage ??
//           page > 1,
//       };

//       setCases(nextCases);
//       setPagination(nextPagination);

//       sahyogResponseCache.set(queryKey, {
//         createdAt: Date.now(),
//         data: nextCases,
//         pagination: nextPagination,
//       });
//     } catch (err) {
//       if (err.name === "AbortError") {
//         return;
//       }

//       console.error(
//         "FETCH SAHYOG CASES ERROR:",
//         err
//       );

//       if (!hasCachedResponse) {
//         setCases([]);
//       }

//       if (!hasCachedResponse) {
//         setError(
//           err.message ||
//           "Unable to load Sahyog cases. Please try again."
//         );
//       }
//     } finally {
//       if (requestId === requestIdRef.current) {
//         setLoading(false);
//       }
//     }
//   };

//   // ==========================================
//   // FETCH WHEN PAGE / SEARCH / FILTER CHANGES
//   // ==========================================

//   useEffect(() => {
//     const controller = new AbortController();

//     fetchCases(controller.signal);

//     return () => controller.abort();
//   }, [
//     backendUrl,
//     page,
//     search,
//     filters,
//     queryKey,
//   ]);

//   // ==========================================
//   // SEARCH
//   // ==========================================

//   const handleSearch = (event) => {
//   event.preventDefault();

//   const normalizedSearch = searchInput.trim();

//   setPageInUrl(
//     1,
//     normalizedSearch,
//     filters
//   );
// };

//   const setPageInUrl = (
//   nextPage,
//   nextSearch = search,
//   nextFilters = filters
// ) => {
//   const normalizedSearch = String(nextSearch || "").trim();

//   // IMPORTANT:
//   // Keep React search state synchronized with URL search.
//   setSearch(normalizedSearch);

//   const nextParams = new URLSearchParams();

//   nextParams.set("page", String(nextPage));

//   if (normalizedSearch) {
//     nextParams.set("search", normalizedSearch);
//   }

//   Object.entries(nextFilters).forEach(([key, value]) => {
//     if (
//       typeof value === "string" &&
//       value.trim()
//     ) {
//       nextParams.set(key, value.trim());
//     }
//   });

//   setParams(nextParams);
// };

//   // ==========================================
//   // CLEAR SEARCH
//   // ==========================================

//   const clearSearch = () => {
//     setSearchInput("");

//     setPageInUrl(
//       1,
//       "",
//       filters
//     );
//   };

//   // ==========================================
//   // FILTER CHANGE
//   // ==========================================

//   const handleFilterChange = (
//     field,
//     value
//   ) => {
//     setFilters((previous) => {
//       const next = {
//         ...previous,
//         [field]: value,
//       };

//       // State changed:
//       // reset District + Tehsil
//       if (field === "state") {
//         next.district = "";
//         next.tehsil = "";
//       }

//       // District changed:
//       // reset Tehsil
//       if (field === "district") {
//         next.tehsil = "";
//       }

//       setPageInUrl(
//         1,
//         search,
//         next
//       );

//       return next;
//     });
//   };

//   // ==========================================
//   // CLEAR ALL FILTERS
//   // ==========================================

//   const clearFilters = () => {
//     const nextFilters = {
//       state: "",
//       district: "",
//       tehsil: "",
//     };

//     setFilters(nextFilters);

//     setPageInUrl(
//       1,
//       search,
//       nextFilters
//     );
//   };

//   // ==========================================
//   // CLEAR EVERYTHING
//   // ==========================================

//   const clearAll = () => {
//     const nextFilters = {
//       state: "",
//       district: "",
//       tehsil: "",
//     };

//     setSearchInput("");
//     setFilters(nextFilters);

//     setPageInUrl(
//       1,
//       "",
//       nextFilters
//     );
//   };

//   // ==========================================
//   // ACTIVE FILTER COUNT
//   // ==========================================

//   const activeFilterCount = useMemo(() => {
//     return Object.values(filters).filter(
//       (value) =>
//         typeof value === "string" &&
//         value.trim() !== ""
//     ).length;
//   }, [filters]);

//   const hasSearch =
//     search.trim() !== "";

//   const hasActiveSearchOrFilters =
//     hasSearch ||
//     activeFilterCount > 0;

//   // ==========================================
//   // PAGINATION NUMBERS
//   // Same behavior as UserList
//   // ==========================================

//   const pageNumbers = useMemo(() => {
//     const totalPages =
//       pagination.totalPages;

//     if (!totalPages) {
//       return [];
//     }

//     const currentPage =
//       pagination.currentPage;

//     if (totalPages <= 7) {
//       return Array.from(
//         { length: totalPages },
//         (_, index) => index + 1
//       );
//     }

//     if (currentPage <= 4) {
//       return [
//         1,
//         2,
//         3,
//         4,
//         5,
//         "...",
//         totalPages,
//       ];
//     }

//     if (
//       currentPage >=
//       totalPages - 3
//     ) {
//       return [
//         1,
//         "...",
//         totalPages - 4,
//         totalPages - 3,
//         totalPages - 2,
//         totalPages - 1,
//         totalPages,
//       ];
//     }

//     return [
//       1,
//       "...",
//       currentPage - 1,
//       currentPage,
//       currentPage + 1,
//       "...",
//       totalPages,
//     ];
//   }, [pagination]);

//   // ==========================================
//   // DATE FORMAT
//   // ==========================================

//   const formatDate = (date) => {
//     if (!date) {
//       return "-";
//     }

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "-";
//     }

//     return new Intl.DateTimeFormat("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//       timeZone: "UTC",
//     }).format(parsedDate);
//   };

//   // ==========================================
//   // RENDER
//   // ==========================================

//   return (
//     <main className="min-h-screen bg-gray-50">

//       <style>{`
//         @keyframes loading-slide {
//           0% {
//             transform: translateX(-105%);
//           }

//           50% {
//             transform: translateX(105%);
//           }

//           100% {
//             transform: translateX(210%);
//           }
//         }
//       `}</style>

//       <section className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">

//         {/* =====================================
//             HEADER
//         ===================================== */}

//         <div className="mb-6">

//           <div className="flex flex-col gap-4">

//             <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

//               <div>

//                 <div className="mb-2">
//                   <Link
//                     to="/sahyog-list"
//                     className="text-sm font-medium text-[var(--ljka-primary)] hover:underline"
//                   >
//                     ← Sahyog
//                   </Link>
//                 </div>

//                 <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
//                   Late Members  Sahyog
//                 </h1>

//                 <p className="mt-1 text-sm text-gray-500">
//                   Active Sahyog cases and
//                   verified support information
//                 </p>

//               </div>

//             </div>

//           </div>

//         </div>

//         {/* =====================================
//             SEARCH + FILTER BAR
//         ===================================== */}

//         {!loading && (
//           <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

//             <div className="flex flex-col gap-3 lg:flex-row">

//               {/* Search */}

//               <form
//                 onSubmit={handleSearch}
//                 className="flex min-w-0 flex-1"
//               >

//                 <div className="relative flex-1">

//                   <Search
//                     size={19}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />

//                   <input
//                     type="text"
//                     value={searchInput}
//                     onChange={(event) =>
//                       setSearchInput(
//                         event.target.value
//                       )
//                     }
//                     placeholder="Search by name, Member ID, phone, email or Sahyog ID..."
//                     className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-10 text-sm text-gray-900 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
//                   />

//                   {searchInput && (
//                     <button
//                       type="button"
//                       onClick={clearSearch}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
//                       aria-label="Clear search"
//                     >
//                       <X size={17} />
//                     </button>
//                   )}

//                 </div>

//                 <button
//                   type="submit"
//                   className="ml-2 h-11 rounded-lg bg-gray-900 px-5 text-sm font-medium text-white transition hover:bg-gray-800"
//                 >
//                   Search
//                 </button>

//               </form>

//               {/* Filter Button */}

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowFilters(
//                     (previous) =>
//                       !previous
//                   )
//                 }
//                 className={`flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition ${showFilters ||
//                     activeFilterCount > 0
//                     ? "border-gray-900 bg-gray-900 text-white"
//                     : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
//                   }`}
//               >

//                 <Filter size={17} />

//                 Filters

//                 {activeFilterCount > 0 && (
//                   <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-semibold text-gray-900">
//                     {activeFilterCount}
//                   </span>
//                 )}

//               </button>

//             </div>

//             {/* =====================================
//                 ACTIVE SEARCH / FILTER SUMMARY
//             ===================================== */}

//             {hasActiveSearchOrFilters && (
//               <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">

//                 <div className="text-xs text-gray-500">

//                   {hasSearch && (
//                     <span>
//                       Search:{" "}
//                       <span className="font-semibold text-gray-800">
//                         {search}
//                       </span>
//                     </span>
//                   )}

//                   {hasSearch &&
//                     activeFilterCount > 0 && (
//                       <span className="mx-2">
//                         •
//                       </span>
//                     )}

//                   {activeFilterCount > 0 && (
//                     <span>
//                       {activeFilterCount} filter
//                       {activeFilterCount > 1
//                         ? "s"
//                         : ""}{" "}
//                       applied
//                     </span>
//                   )}

//                 </div>

//                 <button
//                   type="button"
//                   onClick={clearAll}
//                   className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
//                 >
//                   Clear search & filters
//                 </button>

//               </div>
//             )}

//             {/* =====================================
//                 FILTER PANEL
//             ===================================== */}

//             {showFilters && (
//               <div className="mt-4 border-t border-gray-100 pt-4">

//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

//                   {/* State */}

//                   <div>

//                     <label className="mb-1.5 block text-xs font-medium text-gray-600">
//                       State
//                     </label>

//                     <select
//                       value={filters.state}
//                       onChange={(event) =>
//                         handleFilterChange(
//                           "state",
//                           event.target.value
//                         )
//                       }
//                       className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900"
//                     >

//                       <option value="">
//                         All States
//                       </option>

//                       {stateOptions.map(
//                         (state) => (
//                           <option
//                             key={state.code}
//                             value={state.code}
//                           >
//                             {state.name}
//                           </option>
//                         )
//                       )}

//                     </select>

//                   </div>

//                   {/* District */}

//                   <div>

//                     <label className="mb-1.5 block text-xs font-medium text-gray-600">
//                       District
//                     </label>

//                     <select
//                       value={filters.district}
//                       onChange={(event) =>
//                         handleFilterChange(
//                           "district",
//                           event.target.value
//                         )
//                       }
//                       disabled={!filters.state}
//                       className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
//                     >

//                       <option value="">
//                         {filters.state
//                           ? "All Districts"
//                           : "Select State First"}
//                       </option>

//                       {districtOptions.map(
//                         (district) => (
//                           <option
//                             key={district.code}
//                             value={district.code}
//                           >
//                             {district.name}
//                           </option>
//                         )
//                       )}

//                     </select>

//                   </div>

//                   {/* Tehsil */}

//                   <div>

//                     <label className="mb-1.5 block text-xs font-medium text-gray-600">
//                       Tehsil
//                     </label>

//                     <select
//                       value={filters.tehsil}
//                       onChange={(event) =>
//                         handleFilterChange(
//                           "tehsil",
//                           event.target.value
//                         )
//                       }
//                       disabled={!filters.district}
//                       className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-gray-900 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
//                     >

//                       <option value="">
//                         {filters.district
//                           ? "All Tehsils"
//                           : "Select District First"}
//                       </option>

//                       {tehsilOptions.map(
//                         (tehsil) => (
//                           <option
//                             key={tehsil.code}
//                             value={tehsil.code}
//                           >
//                             {tehsil.name}
//                           </option>
//                         )
//                       )}

//                     </select>

//                   </div>

//                 </div>

//                 {/* Filter Actions */}

//                 {activeFilterCount > 0 && (
//                   <div className="mt-4 flex justify-end">

//                     <button
//                       type="button"
//                       onClick={clearFilters}
//                       className="text-sm font-medium text-gray-600 transition hover:text-gray-900"
//                     >
//                       Clear all filters
//                     </button>

//                   </div>
//                 )}

//               </div>
//             )}

//           </div>
//         )}

//         {/* =====================================
//             ERROR
//         ===================================== */}

//         {!loading && error && (
//           <div className="fixed inset-x-0 bottom-0 top-[108px] z-[90] flex items-center justify-center bg-gray-50/95 px-6 backdrop-blur-sm sm:top-[112px]">

//             <div className="w-full max-w-sm text-center">

//               <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-red-50 text-xl font-bold text-red-600">
//                 !
//               </div>

//               <h3 className="text-base font-semibold text-gray-900">
//                 Unable to load Sahyog cases
//               </h3>

//               <p className="mt-1 text-sm text-gray-500">
//                 {error}
//               </p>

//               <button
//                 type="button"
//                 onClick={() => {
//                   sahyogResponseCache.clear();
//                   fetchCases();
//                 }}
//                 className="mt-4 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
//               >
//                 Retry
//               </button>

//             </div>

//           </div>
//         )}

//         {/* =====================================
//             TABLE
//         ===================================== */}

//         <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

//           <div className="overflow-x-auto">

//             <table className="w-full min-w-[1350px] border-collapse text-left">

//               <thead>

//                 <tr className="border-b border-gray-200 bg-gray-50">

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     S. No.
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Member ID
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Late Member
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     District
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Tehsil
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Death Date
//                   </th>

//                   <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Death Reason
//                   </th>

//                   <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-gray-600">
//                     Donors
//                   </th>

//                 </tr>

//               </thead>

//               <tbody className="divide-y divide-gray-100">

//                 {/* Data */}

//                 {!loading &&
//                   cases.map(
//                     (item, index) => (
//                       <tr
//                         key={item._id}
//                         className="transition hover:bg-gray-50"
//                       >

//                         <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
//                           {(pagination.currentPage - 1) *
//                             pagination.perPage +
//                             index +
//                             1}
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-gray-900">
//                           {item.member?.memberId ||
//                             "-"}
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">

//                           <button
//                             type="button"
//                             onClick={() =>
//                               navigate(
//                                 `/sahyog-list/${item._id}`
//                               )
//                             }
//                             className="font-semibold text-gray-900 hover:text-[var(--ljka-primary)] hover:underline"
//                           >
//                             {upper(item.member?.fullName, "-")}
//                           </button>

//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
//                           {item.member?.district ||
//                             "-"}
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
//                           {item.member?.tehsil ||
//                             "-"}
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-600">
//                           {formatDate(
//                             item.dateOfDeath
//                           )}
//                         </td>

//                         <td className="max-w-[320px] px-4 py-4 text-sm text-gray-600">
//                           <span className="block max-w-[300px] truncate" title={item.causeOfDeath || ""}>
//                             {item.causeOfDeath || "—"}
//                           </span>
//                         </td>

//                         <td className="whitespace-nowrap px-4 py-4 text-sm">

//                           <button
//                             type="button"
//                             onClick={() =>
//                               navigate(
//                                 `/sahyog-list/donations?sahyogId=${item._id}`
//                               )
//                             }
//                             className="inline-flex items-center rounded-lg border border-[var(--ljka-primary)]/20 bg-[var(--ljka-primary-bg)] px-3 py-2 font-semibold text-[var(--ljka-primary)] transition hover:bg-[var(--ljka-primary)] hover:text-white"
//                           >
//                             {item.donationSummary?.count ||
//                               0}
//                             {" · "}
//                             View donors
//                           </button>

//                         </td>

//                       </tr>
//                     )
//                   )}

//                 {/* Empty */}

//                 {!loading &&
//                   cases.length === 0 &&
//                   !error && (
//                     <tr>

//                       <td
//                         colSpan="8"
//                         className="px-6 py-16 text-center"
//                       >

//                         <div className="mx-auto max-w-sm">

//                           <div className="mb-3 text-3xl">
//                             🔎
//                           </div>

//                           <h3 className="text-base font-semibold text-gray-900">
//                             No Sahyog cases found
//                           </h3>

//                           <p className="mt-1 text-sm text-gray-500">
//                             Try changing your
//                             search or filters.
//                           </p>

//                           {hasActiveSearchOrFilters && (
//                             <button
//                               type="button"
//                               onClick={clearAll}
//                               className="mt-4 text-sm font-semibold text-gray-900 underline"
//                             >
//                               Clear search &
//                               filters
//                             </button>
//                           )}

//                         </div>

//                       </td>

//                     </tr>
//                   )}

//               </tbody>

//             </table>

//           </div>

//           {/* =====================================
//               PAGINATION
//           ===================================== */}

//           {!loading &&
//             pagination.totalPages > 0 && (
//               <div className="flex flex-col gap-4 border-t border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

//                 <p className="text-sm text-gray-500">

//                   Showing{" "}

//                   <span className="font-medium text-gray-900">

//                     {cases.length
//                       ? (pagination.currentPage -
//                         1) *
//                       pagination.perPage +
//                       1
//                       : 0}

//                   </span>

//                   {" "}to{" "}

//                   <span className="font-medium text-gray-900">

//                     {Math.min(
//                       pagination.currentPage *
//                       pagination.perPage,
//                       pagination.totalCases
//                     )}

//                   </span>

//                   {" "}of{" "}

//                   <span className="font-medium text-gray-900">
//                     {pagination.totalCases}
//                   </span>

//                   {" "}cases

//                 </p>

//                 <div className="flex items-center gap-1">

//                   {/* First */}

//                   <button
//                     type="button"
//                     disabled={
//                       !pagination.hasPreviousPage
//                     }
//                     onClick={() =>
//                       setPageInUrl(
//                         1,
//                         search,
//                         filters
//                       )
//                     }
//                     className="hidden h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
//                     aria-label="First page"
//                   >
//                     <ChevronsLeft size={17} />
//                   </button>

//                   {/* Previous */}

//                   <button
//                     type="button"
//                     disabled={
//                       !pagination.hasPreviousPage
//                     }
//                     onClick={() =>
//                       setPageInUrl(
//                         Math.max(
//                           pagination.currentPage -
//                           1,
//                           1
//                         ),
//                         search,
//                         filters
//                       )
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     aria-label="Previous page"
//                   >
//                     <ChevronLeft size={17} />
//                   </button>

//                   {/* Page Numbers */}

//                   {pageNumbers.map(
//                     (
//                       pageNumber,
//                       index
//                     ) =>
//                       pageNumber ===
//                         "..." ? (
//                         <span
//                           key={`ellipsis-${index}`}
//                           className="flex h-9 w-9 items-center justify-center text-sm text-gray-400"
//                         >
//                           ...
//                         </span>
//                       ) : (
//                         <button
//                           key={pageNumber}
//                           type="button"
//                           onClick={() =>
//                             setPageInUrl(
//                               pageNumber,
//                               search,
//                               filters
//                             )
//                           }
//                           className={`h-9 min-w-9 rounded-lg px-2 text-sm font-medium transition ${pageNumber ===
//                               pagination.currentPage
//                               ? "bg-gray-900 text-white"
//                               : "border border-gray-200 text-gray-600 hover:bg-gray-50"
//                             }`}
//                         >
//                           {pageNumber}
//                         </button>
//                       )
//                   )}

//                   {/* Next */}

//                   <button
//                     type="button"
//                     disabled={
//                       !pagination.hasNextPage
//                     }
//                     onClick={() =>
//                       setPageInUrl(
//                         Math.min(
//                           pagination.currentPage +
//                           1,
//                           pagination.totalPages
//                         ),
//                         search,
//                         filters
//                       )
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
//                     aria-label="Next page"
//                   >
//                     <ChevronRight size={17} />
//                   </button>

//                   {/* Last */}

//                   <button
//                     type="button"
//                     disabled={
//                       !pagination.hasNextPage
//                     }
//                     onClick={() =>
//                       setPageInUrl(
//                         pagination.totalPages,
//                         search,
//                         filters
//                       )
//                     }
//                     className="hidden h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:flex"
//                     aria-label="Last page"
//                   >
//                     <ChevronsRight size={17} />
//                   </button>

//                 </div>

//               </div>
//             )}

//         </div>

//       </section>

//       {/* =====================================
//           FIXED LOADING STATE
//           Unlike UserList, this is fixed to
//           the visible viewport so mobile users
//           don't have to scroll to see it.
//       ===================================== */}

//       {loading && (
//         <div
//           className="fixed inset-x-0 bottom-0 top-[108px] z-[90] flex items-center justify-center bg-white/95 px-6 backdrop-blur-[2px] sm:top-[112px]"
//           aria-live="polite"
//           aria-label="Loading Sahyog cases"
//         >

//           <div className="flex w-full max-w-sm flex-col items-center px-6 text-center">

//             <div className="relative flex h-20 w-20 items-center justify-center">

//               <span className="absolute inset-0 animate-ping rounded-full border border-[var(--ljka-gold)]/30" />

//               <span className="absolute inset-2 animate-spin rounded-full border-2 border-[var(--ljka-primary)]/15 border-t-[var(--ljka-gold)]" />

//               <img
//                 src="/img/Lakhdatar_Logo.png"
//                 alt="LJKA"
//                 className="h-11 w-11 animate-pulse object-contain"
//               />

//             </div>

//             <p className="mt-5 text-sm font-semibold text-[var(--ljka-primary)]">

//               Loading Sahyog cases

//               <span className="inline-flex w-8 justify-start text-left">

//                 <span className="animate-bounce [animation-delay:0ms]">
//                   .
//                 </span>

//                 <span className="animate-bounce [animation-delay:150ms]">
//                   .
//                 </span>

//                 <span className="animate-bounce [animation-delay:300ms]">
//                   .
//                 </span>

//               </span>

//             </p>

//             <div className="mt-3 h-1 w-48 max-w-full overflow-hidden rounded-full bg-[var(--ljka-primary-bg)]">

//               <div className="h-full w-1/2 animate-[loading-slide_1.4s_ease-in-out_infinite] rounded-full bg-[var(--ljka-gold)]" />

//             </div>

//             <p className="mt-3 text-xs text-gray-500">
//               Bringing the latest Sahyog cases into view
//             </p>

//           </div>

//         </div>
//       )}

//     </main>
//   );
// };

// export default SahyogLateMembers;