async function getLocation(resolvedAddress){
  try {
    const response = await fetch(`https://ipapi.co/${resolvedAddress}/json/`);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("IP location lookup failed:", resolvedAddress, error);
  }
}