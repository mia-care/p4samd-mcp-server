import { CallToolResult } from '@modelcontextprotocol/sdk/types.js'
import { IAPIClient } from '../../../apis/client'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

import { paramsDescriptions, toolNames, toolsDescriptions } from '../../descriptions'
import { TestExecutionModes, TestOutcomes, TestSortOptions, TestTypes, TestVersionFilters } from '../../../apis/enums'

export function registerListTestsTool (server: McpServer, client: IAPIClient) {
  server.tool(
    toolNames.LIST_TESTS,
    toolsDescriptions.LIST_TESTS,
    {
      versionFilter: z.nativeEnum(TestVersionFilters).describe(paramsDescriptions.VERSION_FILTER),
      systemVersion: z.string().optional().describe(paramsDescriptions.SYSTEM_VERSION_NAME),
      length: z.number().optional().describe(paramsDescriptions.LENGTH),
      skip: z.number().optional().describe(paramsDescriptions.SKIP),
      sort: z.nativeEnum(TestSortOptions).optional().describe(paramsDescriptions.SORT),
      search: z.string().optional().describe(paramsDescriptions.SEARCH),
      type: z.array(z.nativeEnum(TestTypes)).optional().describe(paramsDescriptions.TEST_TYPE),
      executionMode: z.array(z.nativeEnum(TestExecutionModes)).optional().describe(paramsDescriptions.TEST_EXECUTION_MODE),
      outcome: z.array(z.nativeEnum(TestOutcomes)).optional().describe(paramsDescriptions.TEST_OUTCOME),
      testSuiteId: z.string().optional().describe(paramsDescriptions.TEST_SUITE_ID),
    },
    async ({ versionFilter, systemVersion, length, skip, sort, search, type, executionMode, outcome, testSuiteId }): Promise<CallToolResult> => {
      try {
        const data = await client.listTests(
          versionFilter,
          systemVersion,
          length,
          skip,
          sort,
          search,
          type,
          executionMode,
          outcome,
          testSuiteId,
        )
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data),
            },
          ],
        }
      } catch (error) {
        const err = error as Error
        return {
          content: [
            {
              type: 'text',
              text: `Error fetching tests for version ${systemVersion}: ${err.message}`,
            },
          ],
        }
      }
    },
  )
}
