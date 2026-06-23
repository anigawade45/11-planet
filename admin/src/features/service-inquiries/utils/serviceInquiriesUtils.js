/**
 * Filters and sorts service inquiries based on query search, period filter, and contact status.
 */
export const filterAndSortServiceInquiries = (data, searchQuery, filterPeriod, filterStatus) => {
  const filtered = data.filter(item => {
    // 1. Search Query
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      (item.clientName || "").toLowerCase().includes(query) ||
      (item.clientEmail || "").toLowerCase().includes(query) ||
      (item.clientContact || "").toLowerCase().includes(query) ||
      (item.companyName || "").toLowerCase().includes(query) ||
      (item.serviceTitle || "").toLowerCase().includes(query) ||
      (item.projectBrief || "").toLowerCase().includes(query)
    );

    // 2. Period Filter
    const itemDate = item.createdAt ? item.createdAt.substring(0, 10) : '';
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    let matchesPeriod = true;
    if (filterPeriod === 'Today') {
      matchesPeriod = itemDate === todayStr;
    } else if (filterPeriod === 'Week') {
      const date = new Date(itemDate);
      const diffTime = Math.abs(today - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      matchesPeriod = diffDays <= 7;
    } else if (filterPeriod === 'Month') {
      matchesPeriod = itemDate.substring(0, 7) === todayStr.substring(0, 7);
    }

    // 3. Status Filter
    const matchesStatus = filterStatus === 'All' || item.contactStatus === filterStatus;

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  // Sort by date descending (latest first)
  return [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};
